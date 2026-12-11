import { profile } from "@/lib/site-data";
export default function ProfileManagement() {
  return <main><PageTitle title="Academic profile" /><section className="cms-form"><label>Full name<input defaultValue={profile.name} /></label><label>Professional position<input defaultValue={profile.position} /></label><label>Professional affiliation<input defaultValue={profile.workplace} /></label><label>Academic institution<input defaultValue={profile.institution} /></label><label>Doctoral programme<input defaultValue={profile.programme} /></label><label>Academic biography<textarea defaultValue={profile.biography} rows={6} /></label><button className="button primary">Save profile</button><p className="form-note">Form is prepared. Connect it to the Prisma user profile API before deployment.</p></section></main>;
}

function PageTitle({ title }: { title: string }) { return <div className="dashboard-page-heading"><div><span className="section-kicker">CONTENT MANAGEMENT</span><h1>{title}</h1></div></div>; }
