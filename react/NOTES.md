# Working Notes

## About Ricardo
- iOS engineer; works with web engineers and wants to be credible in their codebase — reading and reviewing first, contributing second.
- Web baseline (self-reported 2026-09-13): **can read HTML/CSS/JS, cannot write it**. So JavaScript must be taught alongside React, but only the slice React actually uses. Don't assume he can write a `for` loop from memory; do assume he can follow one.
- **Fluent in both SwiftUI and UIKit.** Declarative UI is not new to him — this is the single biggest teaching lever in the course. Teach React as a *delta* from SwiftUI.
- No stated preference on practice format ("whatever is best for learning"). Chose for him: browser-first, zero setup, moving to a real local project once the model is solid.

## Teaching approach
- **Every concept lands as a Swift ⇄ JSX comparison first, then the place the analogy breaks.** The `.sxs` component in `assets/styles.css` is built for exactly this: Swift on the left in orange, React on the right in cyan. Keep that colour mapping — it's a course-wide signal.
- The `.gotcha` box (orange) is reserved for "where the SwiftUI analogy breaks." These are the highest-value moments in the course; a fluent SwiftUI developer's wrong assumptions are more dangerous than a beginner's blank slate. Budget one per lesson, no more.
- Bias every lesson toward **reading and reviewing** over greenfield building — that's the mission. Prefer "here's a diff, what's wrong with it" over "build a todo app." The lesson-1 quiz already does this with the two-root `Row()` snippet; keep escalating it.
- Keep lessons short. One tangible win each.
- **Open each lesson with a cold retrieval question about the previous one**, before teaching anything. Started in lesson 2; make it the house style. Spacing is free here and the user gets an honest signal about what actually stuck.
- **Aim for roughly two-thirds recognition, one-third production.** Lesson 2 settled this ratio: a "what you see → what it means" table plus diff-review quizzes, and only one sandbox that asks him to write JSX. See [learning record 0002](learning-records/0002-props-and-the-binding-trap.md).
- **Lesson 2 plants the question that lesson 5 answers.** The `@Binding` gotcha ends on "pass a function down instead" — so lifting state up should arrive as the answer to a question he has already asked, not as new machinery.

## Tooling decisions (don't re-litigate)
- **The course is FLAT: every page is a sibling at the top level.** No `lessons/`, no `reference/` — `index.html`, `0001-*.html`, `glossary.html` and `js-for-swift-devs.html` all sit together, with only `vendor/` and `assets/` as subdirectories. This is not tidiness; it is the only layout in which every link works.
- **Nothing on this setup may reference a parent directory.** Two independent confirmations, both from Ricardo opening pages off disk in Arc:
  1. `../assets/styles.css` silently did not load — lesson 1 rendered unstyled, and the scripts on that path would have been dead too.
  2. `../reference/glossary.html` did not navigate when clicked — reported 2026-09-13, after lesson 2. Every link in the course resolved correctly on disk and every anchor existed, so this is the browser refusing to cross upward over `file://`, not a typo.
  The permissive direction is *downward*: subdirectories load fine, which is why `vendor/` works. **So: never write `../` in an `href` or `src`, and never link an external stylesheet or script from a page.** The rest of this repo already settled the inlining half of this: `jazz-piano`, `wine` and `em` all inline their styles.
- **Every published page must be self-contained**, following from the above.
- **`build.py` resolves the tension with the skill's "reuse, don't inline" rule.** Shared components stay single-source in `assets/`; the build inlines them into each page between `<!-- inline:name.js -->` / `<!-- /inline -->` markers. Workflow: edit `assets/*`, run `python3 build.py`. It is idempotent, and pages keep working even if it never runs again. **After creating a new lesson, add the markers and run it** — a lesson that links `assets/` directly will silently render unstyled. `build.py` now picks up every `*.html` at the top level automatically, so a new lesson needs no registration.
  - The build escapes `</script` and `<!--` when inlining JS. This is not paranoia: `sandbox.js` documents its own markup in a comment and contains a literal `</script>`, which would otherwise end the tag early and break the page in half.
- **React 18.3.1 UMD, vendored in `vendor/`.** React 19 dropped UMD builds entirely, and ESM-from-CDN is unreliable over `file://`. Everything in scope for this course (function components, JSX, `useState`, props, effects) is byte-identical in 19. Docs and citations still point at react.dev, which is 19.x — that's correct and worth a footnote if he notices a mismatch.
- The three big libraries (~4 MB) are the one thing not inlined — too much to duplicate per lesson. They sit in `vendor/`, a *sub*directory of the pages that load them (the most permissive `file://` case), and each has a `document.write` CDN fallback in the page if the local load fails. So the sandboxes work offline *and* survive a missing folder.
- `assets/sandbox.js` is the core reusable component: live editable React with a preview pane, error box, and optional auto-grading (`data-expect="…"` compares the preview's normalised text to a target and shows ✓). Hooks are injected as function *parameters*, not a prepended source line, so Babel's error line numbers still match what he sees in the editor. Reuse it; don't reinvent per lesson.
- `assets/quiz.js` supports `data-why` per option, so a wrong answer explains itself rather than only revealing the right one.
- Prism (core + js + jsx + swift) vendored for syntax highlighting, themed to the cream paper in `styles.css`.

## Open questions to revisit
- **Biggest gap: what is the actual web stack at his workplace?** Framework (plain React? Next.js?), TypeScript or not, state/data libraries, test setup. The mission is to review *that* codebase, so its conventions should reorder the backlog — e.g. if it's TypeScript-heavy, TS moves much earlier. Ask early.
- Does he have a real PR he could bring to a session? Reviewing actual code from his repo would be the highest-value lesson in the course and would sharpen the mission enormously. **Asked directly in lesson 2's "Ask your teacher" box, along with the TypeScript question above — check for an answer before planning lesson 4.**
- Has he tried asking a web teammate to walk him through a PR? That's the "wisdom" leg of this topic and it's sitting right next to him — worth nudging once lesson 3 or 4 lands.

## Lesson roadmap (backlog)
1. ✅ 0001 — A Component Is a Function: components, JSX, `{}` interpolation, capitalisation, one root. Props introduced only as far as "data arrives as one argument." *Delivered 2026-09-13.*
2. ✅ 0002 — Props Are the Contract: the parameter list as public interface, seven prop syntaxes on sight, `children`, handler props, `onClick={fn}` vs `onClick={fn()}`. Gotcha spent on `@Binding` having no React equivalent. *Delivered 2026-09-13.*
3. State: `useState` vs `@State`. The rule that breaks people — never mutate, always replace (spread). Gotcha: the re-render model, and that a component function re-runs top to bottom.
4. Lists and keys. Anchor: `Identifiable` / diffable data sources. Heavy review-practice lesson: index-as-key is the classic PR bug.
5. Lifting state up — React's `@Binding`. Then prop drilling and when context earns its place.
6. Effects, and "You Might Not Need an Effect." Highest-value reviewing lesson; don't reach it before state is genuinely solid.
7. Reading a web repo: `package.json`, the build step, TypeScript props. Could move much earlier if his team's stack demands it.

Rough dependency: 2 and 3 must precede 4–6. Everything else can flex around what shows up in his actual code review queue.
