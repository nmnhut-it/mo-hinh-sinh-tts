// Renders $...$ and $$...$$ math with KaTeX after each page load (Material's instant navigation emits document$).
// Delimiters match the pymdownx.arithmatex "generic" output configured in mkdocs.yml.
document$.subscribe(({ body }) => {
  renderMathInElement(body, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
      { left: "\\(", right: "\\)", display: false },
      { left: "\\[", right: "\\]", display: true },
    ],
  });
});
