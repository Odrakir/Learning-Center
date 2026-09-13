# Mission set and starting baseline established

Ricardo is learning React to become credible in his team's web codebase —
reading it, reviewing its pull requests with real judgement, and contributing
later. Building his own web app is explicitly *not* the driver, which means
lessons should favour reading and reviewing over greenfield construction.

## Prior knowledge (self-reported, 2026-09-13)
- **Web:** can read HTML/CSS/JS, cannot confidently write it. JavaScript has to
  be taught alongside React, limited to the slice React actually uses.
- **iOS:** fluent in *both* SwiftUI and UIKit. Declarative UI is already a
  native instinct.

## Implications
- The SwiftUI fluency is the course's main lever: teach React as a delta from
  SwiftUI rather than from scratch. It also creates the main risk — false
  analogies held confidently. Every lesson should name explicitly where the
  analogy breaks (JSX is not a result builder; state is not `@State`).
- No JavaScript-from-zero track is needed, but no lesson can assume he'll
  produce JS syntax unaided either. Hence `reference/js-for-swift-devs.html`.
- Practice format was left to the teacher ("whatever is best for learning"), so
  the course is browser-first with live React embedded in each lesson, moving to
  a real local project only once the mental model is solid.
