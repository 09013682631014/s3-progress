import { profile } from "@/lib/site-data";
export default function AboutPage() { return <main className="public-page"><div className="container content-page"><span className="section-kicker">ACADEMIC PROFILE</span><h1>About Me</h1><p>{profile.biography}</p></div></main>; }
