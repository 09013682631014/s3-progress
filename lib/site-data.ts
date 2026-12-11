export const profile = {
  name: "M. Arief Rahman",
  position: "Lecturer and Researcher",
  workplace: "Politeknik Negeri Sriwijaya",
  institution: "Universitas Sriwijaya",
  programme: "Doctoral Programme in Computer Science",
  status: "Doctoral Student",
  country: "Indonesia",
  email: "09013682631014@student.unsri.ac.id",
  researchTitle:
    "Pengembangan Dataset Terintegrasi dan Model Predictive Analytics Berbasis Machine Learning dan Explainable AI untuk Forecasting Kesesuaian Career Development Lulusan Pendidikan Tinggi.",
  researchTitleEn:
    "Development of an Integrated Dataset and Predictive Analytics Model Based on Machine Learning and Explainable AI for Forecasting Career Development Alignment among Higher Education Graduates.",
  biography:
    "M. Arief Rahman adalah dosen dan peneliti dengan minat pada integrasi data pendidikan tinggi, machine learning, Explainable AI, dan predictive analytics. Situs ini merupakan jurnal akademik untuk mendokumentasikan proses perjalanan doktoral serta perkembangan riset secara terbuka.",
};

export const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Explainable AI",
  "Predictive Analytics",
  "Educational Data Mining",
  "Learning Analytics",
  "Graduate Employability",
  "Career Development",
  "Higher Education Information Systems",
  "Tracer Study",
];

export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  content: string;
  location?: string;
};

export type ArticleItem = {
  slug: string;
  title: string;
  abstract: string;
  year: number;
  category: string;
  journal?: string;
  doi?: string;
  status: "Draft" | "Published";
};

export type Announcement = {
  slug: string;
  title: string;
  description: string;
  category: string;
  deadline?: string;
  status: "UPCOMING" | "OPEN" | "ARCHIVED";
};

export type ResearchApplication = {
  slug: string;
  name: string;
  category: string;
  status: "CONCEPT" | "PLANNING" | "PROTOTYPE" | "DEVELOPMENT";
  description: string;
};

export const news: NewsItem[] = [];
export const articles: ArticleItem[] = [];
export const announcements: Announcement[] = [];
export const applications: ResearchApplication[] = [
  {
    slug: "integrated-dataset",
    name: "Integrated Dataset Management",
    category: "Data & Integration",
    status: "CONCEPT",
    description:
      "Arsitektur pengelolaan dataset terintegrasi untuk data akademik, kompetensi, tracer study, dan pengembangan karier.",
  },
  {
    slug: "predictive-analytics",
    name: "Graduate Career Predictive Analytics",
    category: "Machine Learning",
    status: "PLANNING",
    description:
      "Rencana modul prediksi dukungan keputusan yang hanya diaktifkan setelah tersedia data dan evaluasi model yang valid.",
  },
  {
    slug: "explainable-ai",
    name: "Explainable AI Interpretation",
    category: "Responsible AI",
    status: "CONCEPT",
    description:
      "Kerangka interpretasi model global dan individual menggunakan SHAP, LIME, dan evaluasi ketidakpastian.",
  },
];

export const milestones = [
  { title: "Doktoral programme admission", status: "PLANNED", category: "Academic", date: "Tahun akademik", progress: 0 },
  { title: "Coursework and research topic development", status: "PLANNED", category: "Academic", date: "Proses akademik", progress: 0 },
  { title: "Research proposal", status: "PLANNED", category: "Research", date: "Tahapan berikutnya", progress: 0 },
];
