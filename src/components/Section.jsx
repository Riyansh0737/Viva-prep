// one section of the page
function Section({ cls, tag, heading, intro, bottomIntro, groups, footer, first, children }) {
  // the first section uses h1, the others use h2
  let Heading = 'h2';
  if (first) {
    Heading = 'h1';
  }

  let introClass = 'section-body';
  if (bottomIntro) {
    introClass = 'section-body mt-auto';
  }

  return (
    <section className={'section ' + cls}>
      <p className="section-tag">{tag}</p>
      <hr />
      <Heading className="section-heading">{heading}</Heading>
      <hr />

      {intro && <p className={introClass}>{intro}</p>}

      {/* rows of boxes (only some sections have them) */}
      {groups && groups.map((row, rowNumber) => (
        <div key={rowNumber}>
          <hr />
          <div className="feature-grid">
            {row.map((item) => (
              <div className="feature-item" key={item.label}>
                <p className="feature-label">{item.label}</p>
                <p className="feature-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      {footer && (
        <>
          <hr />
          <p className="section-body mt-auto ml-auto text-right">{footer}</p>
        </>
      )}

      {children}
      {first && <div className="scroll-hint">scroll</div>}
    </section>
  );
}

export default Section;
