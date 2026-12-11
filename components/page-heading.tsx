export function PageHeading({ kicker, title, description }: { kicker: string; title: string; description: string }) {
  return <header className="page-heading"><span className="section-kicker">{kicker}</span><h1>{title}</h1><p>{description}</p></header>;
}
