/* =========================================================================
   <Sandbox> — live, editable React running inside the lesson page.
   Reused by every lesson in this course. Requires, loaded before it:
     vendor/react.development.js, vendor/react-dom.development.js,
     vendor/babel.min.js
   (React 19 no longer ships UMD builds, so this course pins React 18.3.1.
    Every API taught here — function components, JSX, useState, props —
    is identical in React 19.)

   Markup:
     <div class="sandbox"
          data-title="Try it"          optional  bar caption
          data-hint="..."              optional  footer text
          data-render="App"            optional  component to mount
          data-rows="12"               optional  editor height
          data-expect="Hello, Ricardo!">   optional  auto-graded target text
       <script type="text/plain" class="sb-src">
   function App() {
     return <h1>Hello</h1>;
   }
       </script>
     </div>

   The <script type="text/plain"> wrapper means JSX can contain raw `<`
   without HTML-escaping it.

   In scope for user code: React, plus the common hooks by bare name
   (useState, useEffect, useRef, useMemo, useCallback, useReducer).
   ========================================================================= */
(function () {
  "use strict";

  /* Handed to user code as function parameters rather than prepended as a
     line of source, so Babel's error line numbers still match the editor. */
  var SCOPE = ["React", "useState", "useEffect", "useRef", "useMemo",
               "useCallback", "useReducer"];

  /* Strip the leading indentation the HTML source forced on us. */
  function dedent(src) {
    var lines = src.replace(/\t/g, "  ").split("\n");
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    var indent = lines.reduce(function (min, line) {
      if (!line.trim()) return min;
      var m = line.match(/^ */)[0].length;
      return m < min ? m : min;
    }, Infinity);
    if (!isFinite(indent)) indent = 0;
    return lines
      .map(function (l) {
        return l.slice(indent);
      })
      .join("\n");
  }

  function norm(s) {
    return (s || "").replace(/\s+/g, " ").trim();
  }

  /* Catches errors thrown during render so one bad edit doesn't blank the
     page — the learner sees React's real message instead. */
  function makeBoundary(onError) {
    function Boundary(props) {
      React.Component.call(this, props);
      this.state = { error: null };
    }
    Boundary.prototype = Object.create(React.Component.prototype);
    Boundary.prototype.constructor = Boundary;
    Boundary.getDerivedStateFromError = function (error) {
      return { error: error };
    };
    Boundary.prototype.componentDidCatch = function (error) {
      onError(error);
    };
    Boundary.prototype.render = function () {
      return this.state.error ? null : this.props.children;
    };
    return Boundary;
  }

  function initSandbox(el) {
    var srcNode = el.querySelector(".sb-src");
    if (!srcNode) return;

    var original = dedent(srcNode.textContent);
    var componentName = el.getAttribute("data-render") || "App";
    var expected = el.getAttribute("data-expect");
    var hint = el.getAttribute("data-hint");
    var title = el.getAttribute("data-title") || "Live React — edit me";
    var rows =
      parseInt(el.getAttribute("data-rows"), 10) ||
      Math.max(6, original.split("\n").length + 1);

    srcNode.remove();

    /* ---- build the shell ------------------------------------------------ */
    el.innerHTML =
      '<div class="sb-bar">' +
      '<span class="sb-title"></span>' +
      '<button type="button" class="sb-run">Run</button>' +
      '<button type="button" class="sb-reset">Reset</button>' +
      "</div>" +
      '<div class="sb-panes">' +
      '<textarea class="sb-editor" spellcheck="false" autocapitalize="off" ' +
      'autocorrect="off" autocomplete="off"></textarea>' +
      '<div class="sb-right"><div class="sb-preview"></div></div>' +
      "</div>" +
      '<div class="sb-err"></div>' +
      (hint || expected ? '<div class="sb-hint"></div>' : "");

    el.querySelector(".sb-title").textContent = title;
    var editor = el.querySelector(".sb-editor");
    var preview = el.querySelector(".sb-preview");
    var errBox = el.querySelector(".sb-err");
    var hintBox = el.querySelector(".sb-hint");
    editor.rows = rows;
    editor.value = original;
    if (hintBox && hint) hintBox.textContent = hint;

    var root = null;
    var container = null;

    function showError(e) {
      errBox.textContent = String((e && e.message) || e);
      errBox.classList.add("show");
    }
    function clearError() {
      errBox.textContent = "";
      errBox.classList.remove("show");
    }

    function grade() {
      if (!expected || !hintBox) return;
      var got = norm(preview.textContent);
      var ok = got === norm(expected);
      hintBox.innerHTML = "";
      var pill = document.createElement("span");
      pill.style.fontWeight = "700";
      pill.style.color = ok ? "var(--good)" : "var(--ink-soft)";
      pill.textContent = ok ? "✓ That's it — " : "Target — ";
      hintBox.appendChild(pill);
      hintBox.appendChild(
        document.createTextNode(
          ok ? "the output matches the target." : "make the output read: " + expected
        )
      );
    }

    function run() {
      clearError();

      var code;
      try {
        code = Babel.transform(editor.value, {
          presets: ["react"],
          filename: "sandbox.jsx",
        }).code;
      } catch (e) {
        showError(e); // syntax error — keep the last good render on screen
        return;
      }

      var Component;
      try {
        /* eslint-disable no-new-func */
        var factory = Function.apply(null, SCOPE.concat(
          code + "\n;return typeof " + componentName + " !== 'undefined' ? " +
            componentName + " : null;"
        ));
        Component = factory.apply(null, SCOPE.map(function (name) {
          return name === "React" ? React : React[name];
        }));
      } catch (e) {
        showError(e);
        return;
      }

      if (typeof Component !== "function") {
        showError(
          "This sandbox mounts a component called `" + componentName +
            "`. Define `function " + componentName + "() { ... }` and return some JSX from it."
        );
        return;
      }

      /* Fresh container every run: no stale roots, no leftover state. */
      if (root) {
        try { root.unmount(); } catch (e) { /* ignore */ }
      }
      preview.innerHTML = "";
      container = document.createElement("div");
      preview.appendChild(container);

      var Boundary = makeBoundary(showError);
      root = ReactDOM.createRoot(container);
      try {
        root.render(
          React.createElement(Boundary, null, React.createElement(Component))
        );
      } catch (e) {
        showError(e);
        return;
      }
      /* Render is async-ish; grade after it has flushed. */
      setTimeout(grade, 0);
    }

    /* ---- wiring --------------------------------------------------------- */
    var timer = null;
    editor.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(run, 500);
    });

    /* Tab indents instead of leaving the editor. */
    editor.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      e.preventDefault();
      var s = editor.selectionStart;
      var t = editor.selectionEnd;
      editor.value = editor.value.slice(0, s) + "  " + editor.value.slice(t);
      editor.selectionStart = editor.selectionEnd = s + 2;
    });

    el.querySelector(".sb-run").addEventListener("click", run);
    el.querySelector(".sb-reset").addEventListener("click", function () {
      editor.value = original;
      run();
    });

    run();
  }

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    if (typeof React === "undefined" || typeof ReactDOM === "undefined" ||
        typeof Babel === "undefined") {
      Array.prototype.forEach.call(
        document.querySelectorAll(".sandbox"),
        function (el) {
          el.innerHTML =
            '<div class="sb-err show">The live sandbox could not start: React ' +
            "or Babel did not load. They come from the vendor/ folder beside " +
            "this lesson, with a CDN fallback — so either that folder is " +
            "missing and you are offline, or the scripts were blocked. " +
            "Reconnect and reload.</div>";
        }
      );
      return;
    }
    Array.prototype.forEach.call(
      document.querySelectorAll(".sandbox"),
      initSandbox
    );
  });
})();
