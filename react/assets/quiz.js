/* =========================================================================
   Quiz — single-answer retrieval practice with immediate feedback.
   Shared across every lesson in this course.

   Markup:
     <div class="quiz" data-correct="2">
       <p class="q">Question text</p>
       <div class="opts">
         <button class="opt" data-why="why this one is wrong">Option A</button>
         <button class="opt" data-why="...">Option B</button>
         <button class="opt" data-why="...">Option C</button>
       </div>
       <p class="fb" data-ok="Right — ..." data-no="Not quite — ..."></p>
     </div>

   data-correct is the zero-based index. A clicked option's data-why is
   appended to the feedback line, so a wrong answer explains *itself*
   rather than only revealing the right one.

   Keep every option the same length: formatting must not leak the answer.
   ========================================================================= */
(function () {
  "use strict";

  function initQuiz(quiz) {
    var correct = parseInt(quiz.getAttribute("data-correct"), 10);
    var opts = Array.prototype.slice.call(quiz.querySelectorAll(".opt"));
    var fb = quiz.querySelector(".fb");
    var answered = false;

    opts.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        if (answered) return;
        answered = true;

        opts.forEach(function (b, j) {
          b.disabled = true;
          if (j === correct) b.classList.add("correct");
        });
        if (i !== correct) btn.classList.add("wrong");

        if (!fb) return;
        var base =
          i === correct
            ? fb.getAttribute("data-ok") || "Correct."
            : fb.getAttribute("data-no") || "Not quite — the right answer is marked above.";
        var why = btn.getAttribute("data-why");
        fb.textContent = why ? base + " " + why : base;
        fb.classList.add("show");
      });
    });
  }

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    Array.prototype.slice.call(document.querySelectorAll(".quiz")).forEach(initQuiz);
  });
})();
