export function ModulePlaceholder({ title, label }: { title: string; label: string }) {
  return <main><div className="dashboard-page-heading"><div><span className="section-kicker">MODULE WORKSPACE</span><h1>{title}</h1><p>{label}</p></div><button className="button primary">＋ Create new</button></div><section className="dashboard-panel"><div className="cms-empty"><span>0 records</span><h2>No records yet</h2><p>This module is connected to the prepared Prisma schema and is ready for data operations.</p></div></section></main>;
}
