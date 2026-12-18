# Is Nature Inherently Intelligent? Least Action and Self-Improving Laws

Nov 28, 2026 · @Jay · QED137 Blog

## Light that seems to know where it is going

Shine a ray of light from air into water and it bends. It does not bend by any random amount. It bends by exactly the amount that makes the total travel time from the lamp to the point under water as short as it can be. A lifeguard running along the beach and then swimming to a drowning swimmer solves the same problem, and has to think about it. Light, apparently, does not.

This is Fermat's principle of least time, written down around 1662. For more than three centuries it has left physicists with an uncomfortable feeling. How does the light "know" where it is going before it gets there? How does it compare routes it never takes?

In this post I want to take that feeling seriously instead of explaining it away too quickly. My working thesis is a bold one. Nature behaves *as if* it were intelligent. And the laws we see today may be the result of a self-improving process, repeated over a countably infinite number of steps, that has settled on the forms that work. I will argue for that view as strongly as I can, and then I will test it against the best objections a sceptical physicist would raise.

## The puzzle of least action

Fermat's idea did not stay confined to optics. In the 1740s Maupertuis proposed that all motion minimises a quantity he called *action*. He saw this as proof of a wise Creator who achieves everything with the least effort. Euler made the idea mathematical, Lagrange built mechanics on it, and Hamilton gave it the form every physics student now learns:

```latex
S[q] = \int_{t_1}^{t_2} L(q, \dot q, t)\, dt, \qquad \delta S = 0
```

Here L is the Lagrangian, usually kinetic minus potential energy. The rule says: among all conceivable histories that start at one point and end at another, nature picks the one where the action S does not change to first order under small variations.

The principle is astonishingly general. Classical mechanics, electromagnetism, general relativity and the Standard Model of particle physics can all be written as "find the stationary point of an action". Noether's theorem then turns every symmetry of that action into a conservation law. Energy, momentum and charge are conserved *because* the action has symmetries.

And yet the old philosophical worry never fully went away. A law that compares whole histories, with both endpoints fixed, sounds teleological: it seems to look at the goal first and then choose the route. That is exactly the kind of purpose-driven explanation that modern science was built to avoid.

## Feynman's answer: try everything, keep what agrees

Quantum mechanics gave the most beautiful answer to Fermat's puzzle. In Feynman's path-integral picture, a particle (or a photon) does not choose one path. It takes *every* path, and each path contributes a little rotating arrow, a complex phase set by its action:

```latex
K(b, a) = \int \mathcal{D}q \; e^{\, i S[q] / \hbar}
```

For wild, zig-zag paths the action changes quickly from one path to its neighbour. Their arrows point in all directions and cancel. Near the path where the action is stationary, neighbouring paths have almost the same phase. Their arrows line up and add. In the limit where the action is huge compared with Planck's constant (our everyday world), only that narrow bundle survives. That surviving path is the classical one.

So light does not "know" the fastest route. It explores all routes at once, and interference throws away every route except the ones whose neighbours agree with them. The principle of least action is what remains after a vast, democratic vote among all possibilities.

This is the first place where I think the word "intelligence" stops being purely poetic. Search through a huge space of possibilities, combined with a rule that keeps only what is stable under small changes, is a description of how good problem-solving works. Nature does it without a mind, but it does it.

## Nature as an optimiser, step by step

Once you start looking, optimisation is everywhere in physics:

- **Thermodynamics.** A system in contact with a heat bath settles into the state that minimises its free energy, F = E − TS. It trades low energy against high entropy and finds the best compromise at each temperature.
- **Annealing.** Cool a metal slowly and its atoms find a near-perfect crystal. Cool it fast and you get a glass, stuck in a poor local minimum. Computer scientists copied this exact process as *simulated annealing*, one of the most useful optimisation algorithms we have.
- **Soap films and crystals.** A soap film spanning a wire frame finds a minimal surface. Snowflakes and crystals grow into shapes that balance surface energy against growth rate.
- **Living systems.** Evolution by natural selection is a step-by-step search: vary, test, keep what survives, repeat. Over billions of generations it produced eyes, brains and photosynthesis.

The example that speaks most directly to my thesis is Kenneth Wilson's **renormalization group (RG)**. Take a theory described at some fine scale. Average over the smallest details (for instance, replace each block of spins by one effective spin) and rewrite the theory at the coarser scale. Then do it again, and again. Each step is a map on the space of possible laws:

```latex
g_{n+1} = R(g_n), \qquad n = 0, 1, 2, \dots
```

where g lists all the coupling constants. After many steps, most details of the starting theory are washed out. The flow runs towards a small number of *fixed points*, where R(g\*) = g\*. This is why water near its critical point and a magnet near its Curie temperature obey the same laws: they flow to the same fixed point. It is called universality.

The RG is, quite literally, a countable sequence of steps that forgets what does not matter and keeps what does. The laws we measure at everyday energies are what survived that sequence.

## Self-improving laws: the present as a fixed point

Now the speculative step. Suppose the laws of nature were not handed down once and for all. Suppose they are the current state of a process that keeps refining them. Write the laws at stage n as Lₙ and the refining process as a map T:

```latex
L_{n+1} = T(L_n), \qquad L^{*} = \lim_{n \to \infty} L_n, \qquad T(L^{*}) = L^{*}
```

The steps are indexed by the natural numbers 0, 1, 2, …, so the process runs for a *countably* infinite number of steps. Mathematics tells us when such a process settles down. Banach's fixed-point theorem says that if T always brings any two candidate laws closer together (a contraction), then there is exactly one fixed point L\*, and every starting point converges to it. The final laws would then not depend on where the process began. Only the fixed point would leave a trace.

That would explain several things that otherwise look like luck:

1. **Why the laws are so economical.** A fixed point keeps only the structure that survives every further refinement. Anything arbitrary has been iterated away, just as the RG washes out irrelevant details.
2. **Why variational principles work.** If T improves some measure of stability or consistency at each step, the fixed point is an extremum of that measure. Laws that look like "something is stationary" are what such a process should leave behind.
3. **Why our laws are slightly approximate.** We live at a large but finite n, not at infinity. So we should see the fixed-point laws plus tiny corrections that shrink with each step. That is exactly the structure of effective field theory, where corrections are suppressed by powers of (energy / cut-off scale).

I am not the first to think in this direction. John Wheeler spoke of "law without law": the idea that the regularities of physics might themselves emerge from something more primitive. Lee Smolin proposed *cosmological natural selection*: black holes spawn new universes whose constants are slightly mutated, so over many generations universes that make many black holes come to dominate. Smolin's version makes testable claims. For example, he argued it implies an upper limit on neutron-star masses, and the roughly two-solar-mass neutron stars found since 2010 are widely seen as a challenge to its simplest form. That is a good sign for the general idea, even if one version struggles: it can be put in a form that experiments can test.

## Is it really intelligence? The sceptic's case

A good theorist argues against their own idea before anyone else does. Here are the strongest objections I know.

**"Least" is often not least.** The action only has to be *stationary*, not minimal. Light reflecting inside a concave mirror can follow a path of maximum time. In relativity, a free-falling clock follows the path of *longest* proper time. A goal-seeking intelligence would minimise or maximise something definite. Nature just sits at points where small changes do not matter, which is a weaker and less purposeful condition.

**The same physics can be written without any goal.** The condition δS = 0 is mathematically equivalent to the Euler–Lagrange equations, which are local differential equations. Each moment simply determines the next. Nothing looks ahead. The "global" view and the "local" view are two descriptions of one law, so the appearance of foresight may say more about our favourite notation than about nature.

**Selection effects can fake design.** We can only observe a universe whose laws allow observers. Any universe we find ourselves in will look "tuned" for complexity, whether or not any process improved it. This anthropic argument does not prove the iteration picture wrong, but it means fine-tuning alone cannot be evidence for it.

**Optimisation is not intention.** A river finds the sea and a ball rolls to the bottom of a bowl, but we do not call them intelligent. If "intelligent" just means "ends up at an extremum", the word loses its meaning. Intelligence as we know it involves building models of the world and choosing actions based on predicted outcomes. There is no evidence that a photon does that.

**What is the map T, and where does it run?** An iteration of laws needs a stage on which the iteration happens, and something that compares one set of laws with the next. Unless we can say what T is and derive a prediction from it, "self-improving laws" remains a beautiful metaphor rather than a theory.

I find the last objection the most serious. The first four mostly warn us not to read too much into words like "least" or "intelligent". The fifth asks for actual physics.

## Closing: intelligence as nature's own trick

Where does this leave the thesis? I would put it like this. Nature is not intelligent in the sense of having intentions. But the processes at the heart of physics have the same structure as intelligent search. Interference sums over every possibility and keeps the stable ones. Thermal systems trade cost against freedom. The renormalization group forgets detail one step at a time until only fixed points remain. Evolution varies, tests and keeps what works.

Perhaps the right way round is not "nature is intelligent like us" but "we are intelligent like nature". Our brains, and now our learning machines, which are trained by repeated small steps down a loss landscape, may be nature's oldest trick running on new hardware: explore, compare, keep what survives, repeat.

Whether the laws themselves are the fixed point of such a process is an open question, and I think a worthwhile one. To turn it into physics we need to say what the refining map T is, and find one prediction that the idea makes and the standard picture does not.

Until then, I am happy to stand with Keats: *"A thing of beauty is a joy forever."* The principle of least action is one of the most beautiful things we know. Asking why nature should be so beautifully economical is, I think, one of the best questions physics can ask.
