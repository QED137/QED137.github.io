# QED137.github.io
MyWebPage

## Frontend assets

Install the frontend dependencies with `npm ci` and rebuild the shared stylesheet
with `npm run build:css` after changing page classes or `tailwind.config.cjs`.
The generated CSS is committed because the site is served as static files.

## Contact form email

The contact handler uses PHPMailer over authenticated SMTP. Install its PHP
dependency with `composer install --no-dev`, then configure these environment
variables in the hosting control panel or server environment:

- `SMTP_HOST`
- `SMTP_PORT` (`587` for STARTTLS or `465` for implicit TLS)
- `SMTP_ENCRYPTION` (`tls` or `ssl`)
- `SMTP_USERNAME`
- `SMTP_PASSWORD`

Use the mailbox provider's documented SMTP settings. Never commit real SMTP
credentials. Failed messages are stored outside the web root; entries older
than 30 days are pruned on each valid contact-form submission.
