export function PolicyPage({ title, text }: { title: string; text: string }) {
  return <main className="public-page"><div className="container content-page"><span className="section-kicker">LEGAL & RESEARCH GOVERNANCE</span><h1>{title}</h1><p>{text}</p></div></main>;
}
