export default function PageHead({
  eyebrow,
  title,
  titleEm,
  sub,
}: {
  eyebrow: string;
  title: string;
  titleEm: string;
  sub: string;
}) {
  return (
    <section className="page-head">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="section-title">{title} <em>{titleEm}</em></h1>
          <p className="section-sub">{sub}</p>
        </div>
      </div>
    </section>
  );
}
