# Mission: React

## Why
Ricardo is an iOS engineer who works alongside web engineers. He wants to stop
being a passenger in the web half of the product: to read the web codebase,
review its pull requests with real judgement, and hold his own when web
architecture is being decided — instead of deferring because "that's the web
side." Contributing code is the eventual payoff; being *credible* is the
immediate one.

## Success looks like
- Opens a React pull request and can narrate what the diff does, without help.
- Leaves a review comment on React code that a senior web engineer would agree with — not just style nits, but "this state doesn't belong here" / "this effect isn't needed."
- Reads an unfamiliar component and can name its props, its state, and where its data comes from.
- Explains React's rendering model out loud — re-render on state change, props down, events up — and knows where it genuinely differs from SwiftUI rather than assuming they match.
- Recognises the standard React bug shapes on sight: mutated state, missing/index keys, effects doing work that belongs in an event handler, state that should have been derived.
- Can write a small component from scratch and wire it into an existing screen.
- Can read a web project's `package.json` and file tree and say what the build actually does.

## Constraints
- Can *read* HTML/CSS/JS, cannot confidently *write* it. JavaScript itself needs teaching alongside React — but only the JavaScript that React code actually uses.
- Fluent in both SwiftUI and UIKit. Declarative UI is a known idea, so lean on that: teach React as a *delta* from SwiftUI, and be explicit where the analogy breaks (this is where the real misconceptions will come from).
- Reading and reviewing outrank building. When a topic has to be cut, keep what shows up in pull requests.
- Self-taught, asynchronous, no deadline. Optimise for retention over coverage.
- Lessons must run with zero setup — React is live in the page — until the tooling lesson makes a local project worth the trouble.

## Out of scope
- React Native. This is React for the web; the shared name is a trap, not a shortcut.
- Frameworks on top of React (Next.js, Remix) and Server Components, until the core model is solid.
- CSS craft, design systems, animation, accessibility depth.
- State libraries (Redux, Zustand, TanStack Query) until plain `useState` and lifting state are second nature.
- Building and shipping a production app of his own.

## Status
- **Defined:** 2026-09-13.
- **Revisions:** none yet.
