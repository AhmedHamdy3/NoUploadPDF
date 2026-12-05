## PDF engine rules

- This code runs inside a Web Worker: do not use the DOM, React, or `window`.
- File contents must never leave the browser: do not use `fetch` or analytics.
- Run only one PDF operation per file.
