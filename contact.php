<?php
declare(strict_types=1);

/**
 * Contact form handler for janmajay.de
 *
 * Form fields expected (POST): name, email, subject, message
 * Anti-spam fields to add to your HTML form:
 *   <input type="text" name="website" tabindex="-1" autocomplete="off"
 *          style="position:absolute;left:-9999px" aria-hidden="true">
 *   <input type="hidden" name="ts" value="">   (filled by JS, see bottom of file)
 *
 * Works with a normal form submit (redirects back with ?status=...)
 * and with fetch()/AJAX (returns JSON if the request sends "Accept: application/json").
 *
 * Protection: honeypot, minimum fill time, 5 messages/IP/hour, DAILY_CAP emails/day in total.
 * Messages that could not be emailed (daily cap reached or mail() failed) are saved to
 * STORAGE_DIR/unsent_messages.jsonl — check that file now and then.
 */

// ---------- Settings ----------
const TO_ADDRESS        = 'contact@janmajay.de';
const FROM_ADDRESS      = 'contact@janmajay.de';   // must be a mailbox on your own domain
const REDIRECT_PAGE     = '/contact.html';          // page to send visitors back to
const SEND_CONFIRMATION = false;                    // true = send a fixed-text auto-reply (no user input in it)
const MIN_SECONDS       = 3;                        // humans need longer than this to fill in the form
const MAX_PER_HOUR      = 5;                        // submissions per IP per hour
const LIMITS            = ['name' => 100, 'email' => 254, 'subject' => 150, 'message' => 5000];
const DAILY_CAP         = 40;                       // max emails sent per day in total (Hostinger mail() allows 100/day)
// Folder for the daily counter and unsent messages. Default: a folder NEXT TO public_html,
// so it is never reachable from the web and never ends up in your Git repository.
define('STORAGE_DIR', dirname(__DIR__) . '/contact_data');

// ---------- Helpers ----------
function wants_json(): bool {
    return str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');
}

function respond(int $code, string $status, string $text): never {
    http_response_code($code);
    if (wants_json()) {
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode(['ok' => $code < 400, 'status' => $status, 'message' => $text]);
    } else {
        header('Location: ' . REDIRECT_PAGE . '?status=' . urlencode($status), true, 303);
    }
    exit;
}

function one_line(string $s): string {
    return trim(preg_replace('/[\r\n\t]+/', ' ', $s));
}

function encode_header(string $s): string {
    $encoded = iconv_mime_encode('Subject', $s, [
        'scheme' => 'Q',
        'input-charset' => 'UTF-8',
        'output-charset' => 'UTF-8',
        'line-length' => 76,
        'line-break-chars' => "\r\n",
    ]);
    if ($encoded === false) {
        throw new RuntimeException('Could not encode the email subject.');
    }
    return substr($encoded, strlen('Subject: '));
}

function send_mail(string $to, string $subject, string $body, string $replyTo): bool {
    $headers = [
        'From'                      => 'Janmajay Kumar <' . FROM_ADDRESS . '>',
        'Reply-To'                  => $replyTo,
        'MIME-Version'              => '1.0',
        'Content-Type'              => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => '8bit',
    ];
    // Keep lines under the SMTP limit and use CRLF line endings
    $body = wordwrap(str_replace(["\r\n", "\r"], "\n", $body), 900, "\n", true);
    $body = str_replace("\n", "\r\n", $body);
    // -f sets the envelope sender, which improves deliverability on most hosts
    return mail($to, encode_header($subject), $body, $headers, '-f' . FROM_ADDRESS);
}

function storage_dir(): string {
    $dir = STORAGE_DIR;
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    if (!is_dir($dir) || !is_writable($dir)) {
        $dir = sys_get_temp_dir() . '/contact_data';   // fallback if the folder can't be created
        if (!is_dir($dir)) {
            @mkdir($dir, 0700, true);
        }
    }
    return $dir;
}

/** Reserve one slot in today's global quota. Returns false when the daily cap is reached. */
function take_daily_slot(): bool {
    $file = storage_dir() . '/sent_' . date('Y-m-d') . '.count';
    $fp = @fopen($file, 'c+');
    if ($fp === false) {
        return true;                                    // never block real visitors because of a file problem
    }
    flock($fp, LOCK_EX);
    $count = (int) stream_get_contents($fp);
    $ok = $count < DAILY_CAP;
    if ($ok) {
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, (string) ($count + 1));
    }
    flock($fp, LOCK_UN);
    fclose($fp);
    return $ok;
}

/** Keep a copy of a message that was not emailed, so nothing is lost. */
function save_unsent(string $reason, array $data): bool {
    $line = json_encode(['time' => date('c'), 'reason' => $reason] + $data, JSON_UNESCAPED_UNICODE) . "\n";
    return @file_put_contents(storage_dir() . '/unsent_messages.jsonl', $line, FILE_APPEND | LOCK_EX) !== false;
}

function too_many_requests(): bool {
    $ip   = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $file = sys_get_temp_dir() . '/contact_rl_' . hash('sha256', $ip);
    $now  = time();
    $hits = is_file($file) ? array_filter(
        array_map('intval', explode(',', (string) file_get_contents($file))),
        fn($t) => $t > $now - 3600
    ) : [];
    if (count($hits) >= MAX_PER_HOUR) {
        return true;
    }
    $hits[] = $now;
    file_put_contents($file, implode(',', $hits), LOCK_EX);
    return false;
}

// ---------- Request checks ----------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('Method not allowed.');
}

// Honeypot: real visitors never see or fill this field
if (trim($_POST['website'] ?? '') !== '') {
    respond(200, 'sent', 'Thanks, your message has been sent.'); // pretend success to bots
}

// Too-fast submissions are almost always bots (skip check if the JS timestamp is missing)
$ts = (int) ($_POST['ts'] ?? 0);
if ($ts > 0 && (int) (microtime(true) * 1000) - $ts < MIN_SECONDS * 1000) {
    respond(200, 'sent', 'Thanks, your message has been sent.');
}

if (too_many_requests()) {
    respond(429, 'rate_limited', 'Too many messages from your connection. Please try again later or email ' . TO_ADDRESS . ' directly.');
}

// ---------- Validate input ----------
$name    = one_line($_POST['name'] ?? '');
$email   = trim($_POST['email'] ?? '');
$subject = one_line($_POST['subject'] ?? '');
$message = trim(str_replace("\0", '', $_POST['message'] ?? ''));

foreach (['name' => $name, 'email' => $email, 'subject' => $subject, 'message' => $message] as $field => $value) {
    $length = preg_match('//u', $value) ? iconv_strlen($value, 'UTF-8') : false;
    if ($length === false) {
        respond(400, 'invalid_encoding', 'Please use valid UTF-8 text in the form.');
    }
    if ($length > LIMITS[$field]) {
        respond(400, 'too_long', 'Your ' . $field . ' is too long (maximum ' . LIMITS[$field] . ' characters).');
    }
}

if ($name === '' || $subject === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, 'invalid', 'Please provide your name, a valid email address, a subject and a message.');
}

// ---------- Send to you ----------
$body = "New message from the contact form on janmajay.de\n\n"
      . "Name:    $name\n"
      . "Email:   $email\n"
      . "Subject: $subject\n"
      . "Sent:    " . date('Y-m-d H:i T') . "\n\n"
      . "Message:\n$message\n";

$record = ['name' => $name, 'email' => $email, 'subject' => $subject, 'message' => $message];
$received = "Thanks, your message has been received. I'll get back to you soon.";

// Global daily cap: protects the mail quota if many different IPs flood the form
if (!take_daily_slot()) {
    if (save_unsent('daily_cap', $record)) {
        respond(200, 'sent', $received);
    }
    respond(503, 'error', "Sorry, your message couldn't be sent right now. Please email " . TO_ADDRESS . ' directly.');
}

if (!send_mail(TO_ADDRESS, 'Contact form: ' . $subject, $body, $email)) {
    if (save_unsent('mail_failed', $record)) {
        respond(200, 'sent', $received);
    }
    respond(500, 'error', "Sorry, your message couldn't be sent. Please email " . TO_ADDRESS . ' directly.');
}

// ---------- Optional auto-reply (fixed text only, so it can't be abused for spam) ----------
if (SEND_CONFIRMATION) {
    send_mail(
        $email,
        'Thanks for your message',
        "Hello,\n\nthanks for getting in touch. I've received your message and will reply as soon as I can.\n\n"
        . "Best regards,\nJanmajay Kumar\nhttps://janmajay.de\n\n"
        . "(If you didn't use the contact form on janmajay.de, you can ignore this email.)",
        TO_ADDRESS
    );
}

respond(200, 'sent', "Thanks, your message has been sent. I'll get back to you soon.");

/*
 * ---- Add this to your contact page (HTML) ----
 *
 * Inside the <form>:
 *   <input type="text" name="website" tabindex="-1" autocomplete="off"
 *          style="position:absolute;left:-9999px" aria-hidden="true">
 *   <input type="hidden" name="ts" id="ts">
 *   <p class="text-xs">Your message is only used to reply to you.
 *      See the <a href="/datenschutz.html">privacy policy</a>.</p>
 *
 * Before </body>:
 *   <script>
 *     document.getElementById('ts').value = Date.now();
 *     const s = new URLSearchParams(location.search).get('status');
 *     const msg = { sent: 'Thanks, your message has been sent.',
 *                   invalid: 'Please fill in all fields with a valid email.',
 *                   too_long: 'One of the fields is too long.',
 *                   rate_limited: 'Too many messages, please try again later.',
 *                   error: "Sorry, something went wrong. Please email contact@janmajay.de." }[s];
 *     if (msg) alert(msg); // or show it in a styled box on the page
 *   </script>
 */