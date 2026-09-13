# React Resources

Curated 2026-09-13. React's current stable release is **19.3** (Sept 2026) —
prefer sources published after React 19 (Dec 2024), and treat anything using
class components, `componentDidMount` or `this.state` as historical.

## Knowledge

### Primary — the one that matters
- [react.dev — Learn React](https://react.dev/learn)
  The official docs, rewritten from scratch in 2023 around hooks and function
  components. Genuinely excellent: every page is a lesson with interactive
  challenges. **This is the spine of the course.** Use for: everything. Key
  sections in order — [Describing the UI](https://react.dev/learn/describing-the-ui),
  [Adding Interactivity](https://react.dev/learn/adding-interactivity),
  [Managing State](https://react.dev/learn/managing-state),
  [Escape Hatches](https://react.dev/learn/escape-hatches).
- [react.dev — Thinking in React](https://react.dev/learn/thinking-in-react)
  The five-step method for turning a design into a component tree. The single
  best page for "how do I decide what's a component and where state lives."
- [react.dev — API Reference](https://react.dev/reference/react)
  Use for: exact hook semantics, e.g. [`useState`](https://react.dev/reference/react/useState).

### For the review-a-PR mission specifically
- [react.dev — You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
  The highest-value page in the docs for a reviewer. Catalogues the effect
  misuse that dominates real React pull requests. Read once the effects lesson
  lands, then re-read.
- [react.dev — Keeping Components Pure](https://react.dev/learn/keeping-components-pure)
  Why mutating props/state breaks React. Underpins most "this is a bug" review
  comments.
- [TkDodo's blog — Dominik Dorfmeister](https://tkdodo.eu/blog/all)
  Maintainer of TanStack Query; writes the clearest practitioner-level posts on
  state, effects and data fetching. Use for: the layer above the docs — *why*
  experienced teams structure React the way they do.
- [overreacted.io — Dan Abramov](https://overreacted.io/)
  Former React core team. Deep mental-model essays. Use for: when "why does
  React do it this way?" won't stop nagging. Not a starting point.

### JavaScript underneath React
- [MDN — JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
  The reference standard for the language. Use for: looking up one thing
  precisely (destructuring, spread, array methods, modules).
- [javascript.info — The Modern JavaScript Tutorial](https://javascript.info/)
  Best free structured JS course; strong on the parts React leans on
  (arrow functions, closures, array methods, immutability of object copies).
  Use for: filling a language gap, not for React itself.
- [MDN — Dynamic scripting with JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting)
  Beginner-oriented path if a fundamentals gap opens up.

### Tooling and adjacent
- [react.dev — Creating a React App](https://react.dev/learn/creating-a-react-app)
  The current official guidance on starting a project (framework-first, and
  what to do when you don't want one). Use for: the tooling lesson.
- [TypeScript Handbook — React](https://www.typescriptlang.org/docs/handbook/react.html)
  Nearly every professional React codebase is TypeScript. Use for: reading
  typed props in a PR.
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
  The default testing approach. Use for: understanding the test files in a PR.

## Wisdom (Communities)

- [Reactiflux Discord](https://www.reactiflux.com/) (~77k members)
  The largest professional React chat community; topic-split help channels
  (`#react-help`, `#nextjs-help`, `#testing-help`) and periodic Q&As with React
  engineers. Use for: "is this review comment fair?" and real-time sanity checks.
- [r/reactjs](https://www.reddit.com/r/reactjs/)
  Decent signal, good weekly beginner threads. Use for: comparing how other
  teams have solved a structural problem.
- [react.dev — Community](https://react.dev/community)
  The officially-maintained list, if the above go stale.
- **Closest to home: his own web teammates.** The highest-wisdom community for
  this mission is the web engineers Ricardo already works with. Asking one of
  them to walk him through a real PR is worth more than any forum thread.

## Gaps
- No source yet on **the specific web stack at Ricardo's workplace** — framework, TypeScript or not, state and data-fetching libraries, testing setup. This is the biggest gap: the mission is to review *that* codebase, and its conventions should steer lesson order. Ask him.
- No source yet on **reviewing frontend PRs** as a discipline (as opposed to writing React). Search target for a future session.
