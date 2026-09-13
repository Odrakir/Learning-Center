# Props taught as a contract, and `@Binding` named as the central trap

Lesson 2 (2026-09-13) covered props, `children`, and handler props. The framing
chosen was **"the parameter list is the component's public interface"** rather
than "how to pass data down" — because the mission is reading and reviewing, and
the parameter list is the first line a reviewer reads.

## The non-obvious teaching decision

The lesson's single `.gotcha` was spent on **`@Binding` having no React
equivalent**, not on anything about JSX syntax. Reasoning: a SwiftUI-fluent
developer doesn't arrive at props confused — he arrives *confident*, and the
confident wrong move is expecting write-access back through a prop. That
produces `props.items.push(…)`, which compiles, mutates an object the parent
owns, and silently fails to re-render. It is a bug shape the mission explicitly
names. Every other candidate gotcha was cheaper.

Consequence for later lessons: when lifting state up arrives (roadmap item 5),
it should be introduced as *the answer to a question already asked here*, not as
new machinery. The setup is deliberately planted.

## What was deliberately left out

- Any live demonstration of "events up" causing a visible state change — the
  sandbox uses `alert()` instead. State is lesson 3; introducing `useState` here
  to make the demo prettier would have blown the working-memory budget for the
  sake of polish.
- `useContext`, `memo`, prop-types/TypeScript typing of props.

## Reading-over-writing calibration

Roughly two-thirds of the lesson is recognition rather than production: a
seven-row "what you see → what it means" table of prop syntaxes, and two of the
three closing quizzes are "here is a diff, what's the review comment." Only one
exercise asks him to produce JSX. This ratio matches the mission and should be
the default shape for future lessons unless his own repo demands otherwise.

## Spacing introduced

Lesson 2 opens with a retrieval question about lesson 1 (`count="3"` vs
`count={3}`) before teaching anything. Adopt this as a course-wide pattern: each
lesson begins by making him recall the previous one from memory, cold.

## Still open

Two questions were put to him directly in the lesson's "Ask your teacher" box:
whether the team's web code is TypeScript, and whether he can bring a real pull
request from his repo. Both are blocking better lesson ordering. If the answers
arrive, they belong in `NOTES.md` and probably justify a mission revision.
