import { useState, useMemo } from "react";

const studentData = {
  name: "Menna",
  role: "Software Engineering Student",
  completedProjects: 3,
  certificates: 2,
  skills: 4,
  goals: 3,
};

const projects = [
  { title: "Student Dashboard", status: "Completed", tech: ["React", "Tailwind"], progress: 100, type: "project" },
  { title: "Snake Game", status: "Completed", tech: ["Java", "JavaFX"], progress: 100, type: "project" },
  { title: "Portfolio Site", status: "In Progress", tech: ["Next.js", "CSS"], progress: 40, type: "project" },
];

const skills = [
  { name: "React", level: 80, type: "skill" },
  { name: "Java", level: 85, type: "skill" },
  { name: "UI/UX", level: 90, type: "skill" },
  { name: "SQL", level: 70, type: "skill" },
];

const goals = [
  { title: "Learn Next.js", deadline: "June", progress: 30, type: "goal" },
  { title: "Build Portfolio", deadline: "July", progress: 50, type: "goal" },
  { title: "Contribute to Open Source", deadline: "August", progress: 10, type: "goal" },
];

const certificates = [
  { title: "React Developer", issuer: "Meta", date: "Jan 2025", type: "certificate" },
  { title: "Java Fundamentals", issuer: "Oracle", date: "Mar 2025", type: "certificate" },
];

const allItems = [...projects, ...skills, ...goals, ...certificates];

const navItems = [
  { label: "Overview", icon: "grid", section: "overview" },
  { label: "Projects", icon: "code", section: "projects" },
  { label: "Skills", icon: "bolt", section: "skills" },
  { label: "Certificates", icon: "certificate", section: "certificates" },
  { label: "Goals", icon: "target", section: "goals" },
];

const statusColors = {
  Completed: "bg-emerald-100 text-emerald-700",
  "In Progress": "bg-amber-100 text-amber-700",
};

function ProgressBar({ value, color = "bg-blue-500" }) {
  return (
    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${value}%` }} />
    </div>
  );
}

function Icon({ name, className = "" }) {
  const icons = {
    grid: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
    code: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    bolt: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    certificate: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
    target: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
      </svg>
    ),
    search: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
    ),
    user: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
      </svg>
    ),
    x: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    ),
    menu: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    ),
    trend: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  };
  return icons[name] || null;
}

export default function App() {
  const [activeSection, setActiveSection] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allItems.filter((item) => {
      const title = item.title || item.name || "";
      const extra = item.tech?.join(" ") || item.issuer || item.deadline || "";
      return title.toLowerCase().includes(q) || extra.toLowerCase().includes(q) || item.type.includes(q);
    });
  }, [searchQuery]);

  const showSearchResults = searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:sticky top-0 h-screen z-30 md:z-auto
          w-64 bg-white border-r border-slate-100 flex flex-col
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center">
              <Icon name="trend" className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-slate-800 text-sm tracking-wide">CareerTrack</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="p-4 flex-1 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.section}
              onClick={() => { setActiveSection(item.section); setSidebarOpen(false); }}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all
                ${activeSection === item.section
                  ? "bg-blue-50 text-blue-700 font-medium"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"}
              `}
            >
              <Icon name={item.icon} className="w-[18px] h-[18px] flex-shrink-0" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Profile */}
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center flex-shrink-0">
              <Icon name="user" className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-700 truncate">{studentData.name}</p>
              <p className="text-xs text-slate-400 truncate">Student</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 min-w-0 flex flex-col">

        {/* TOP BAR */}
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-100 px-4 md:px-8 py-3 flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-500"
            onClick={() => setSidebarOpen(true)}
          >
            <Icon name="menu" className="w-5 h-5" />
          </button>

          {/* Search */}
          <div className="flex-1 max-w-md relative">
            <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search projects, skills, goals…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:bg-white transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-slate-400 hover:text-slate-600"
              >
                <Icon name="x" className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Search Results Dropdown */}
            {showSearchResults && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden z-50">
                {searchResults.length === 0 ? (
                  <div className="px-4 py-3 text-sm text-slate-400">No results for "{searchQuery}"</div>
                ) : (
                  <ul>
                    {searchResults.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 cursor-pointer border-b border-slate-50 last:border-0"
                        onClick={() => { setActiveSection(item.type === "certificate" ? "certificates" : item.type + "s"); setSearchQuery(""); }}
                      >
                        <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 capitalize">{item.type}</span>
                        <span className="text-sm text-slate-700">{item.title || item.name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 ml-auto">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-slate-700">{studentData.name}</p>
              <p className="text-xs text-slate-400">{studentData.role}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center flex-shrink-0">
              <Icon name="user" className="w-4 h-4 text-white" />
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="flex-1 p-4 md:p-8 space-y-6">

          {/* OVERVIEW */}
          {activeSection === "overview" && (
            <>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Welcome back, {studentData.name} 👋</h1>
                <p className="text-slate-500 text-sm mt-1">Here's your progress at a glance</p>
              </div>

              {/* Hero */}
              <div className="bg-blue-600 text-white p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-lg">Career Progress</h2>
                  <p className="text-blue-200 text-sm mt-1">You're doing great! Keep building.</p>
                </div>
                <div className="hidden sm:flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10">
                  <Icon name="trend" className="w-7 h-7 text-white" />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: "Projects", value: studentData.completedProjects, icon: "code", color: "text-blue-500 bg-blue-50" },
                  { label: "Certificates", value: studentData.certificates, icon: "certificate", color: "text-amber-500 bg-amber-50" },
                  { label: "Skills", value: studentData.skills, icon: "bolt", color: "text-emerald-500 bg-emerald-50" },
                  { label: "Goals", value: studentData.goals, icon: "target", color: "text-pink-500 bg-pink-50" },
                ].map((item, i) => (
                  <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 hover:shadow-md transition">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${item.color}`}>
                      <Icon name={item.icon} className="w-5 h-5" />
                    </div>
                    <p className="text-2xl font-bold text-slate-800">{item.value}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{item.label}</p>
                  </div>
                ))}
              </div>

              {/* Projects + Skills Grid */}
              <div className="grid md:grid-cols-3 gap-5">
                <div className="md:col-span-2 bg-white p-5 rounded-2xl border border-slate-100">
                  <h2 className="text-base font-semibold text-slate-800 mb-4">Recent Projects</h2>
                  <div className="space-y-3">
                    {projects.map((p, i) => (
                      <div key={i} className="p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 transition">
                        <div className="flex justify-between items-start">
                          <h3 className="text-sm font-medium text-slate-700">{p.title}</h3>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[p.status]}`}>{p.status}</span>
                        </div>
                        <div className="mt-2 flex gap-1.5 flex-wrap">
                          {p.tech.map((t, j) => (
                            <span key={j} className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded">{t}</span>
                          ))}
                        </div>
                        <div className="mt-2.5">
                          <ProgressBar value={p.progress} color={p.progress === 100 ? "bg-emerald-400" : "bg-blue-400"} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-100">
                  <h2 className="text-base font-semibold text-slate-800 mb-4">Skills</h2>
                  <div className="space-y-3.5">
                    {skills.map((s, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-slate-600 font-medium">{s.name}</span>
                          <span className="text-slate-400">{s.level}%</span>
                        </div>
                        <ProgressBar value={s.level} color="bg-indigo-400" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Goals */}
              <div className="bg-white p-5 rounded-2xl border border-slate-100">
                <h2 className="text-base font-semibold text-slate-800 mb-4">Goals</h2>
                <div className="grid sm:grid-cols-3 gap-3">
                  {goals.map((g, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center gap-2 mb-2">
                        <Icon name="target" className="w-4 h-4 text-pink-400 flex-shrink-0" />
                        <p className="text-sm font-medium text-slate-700 truncate">{g.title}</p>
                      </div>
                      <p className="text-xs text-slate-400 mb-2">Due: {g.deadline}</p>
                      <ProgressBar value={g.progress} color="bg-pink-400" />
                      <p className="text-xs text-slate-400 mt-1 text-right">{g.progress}%</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* PROJECTS */}
          {activeSection === "projects" && (
            <>
              <h1 className="text-2xl font-bold text-slate-800">Projects</h1>
              <div className="space-y-3">
                {projects.map((p, i) => (
                  <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 hover:shadow-md transition">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                          <Icon name="code" className="w-5 h-5 text-blue-500" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800">{p.title}</h3>
                          <div className="flex gap-1.5 mt-1">
                            {p.tech.map((t, j) => (
                              <span key={j} className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded">{t}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className={`text-xs px-2.5 py-1 rounded-full ${statusColors[p.status]}`}>{p.status}</span>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-slate-400 mb-1">
                        <span>Progress</span><span>{p.progress}%</span>
                      </div>
                      <ProgressBar value={p.progress} color={p.progress === 100 ? "bg-emerald-400" : "bg-blue-400"} />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* SKILLS */}
          {activeSection === "skills" && (
            <>
              <h1 className="text-2xl font-bold text-slate-800">Skills</h1>
              <div className="grid sm:grid-cols-2 gap-4">
                {skills.map((s, i) => (
                  <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                        <Icon name="bolt" className="w-5 h-5 text-indigo-500" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{s.name}</p>
                        <p className="text-xs text-slate-400">{s.level >= 80 ? "Advanced" : s.level >= 60 ? "Intermediate" : "Beginner"}</p>
                      </div>
                      <span className="ml-auto text-2xl font-bold text-slate-800">{s.level}%</span>
                    </div>
                    <ProgressBar value={s.level} color="bg-indigo-400" />
                  </div>
                ))}
              </div>
            </>
          )}

          {/* CERTIFICATES */}
          {activeSection === "certificates" && (
            <>
              <h1 className="text-2xl font-bold text-slate-800">Certificates</h1>
              <div className="grid sm:grid-cols-2 gap-4">
                {certificates.map((c, i) => (
                  <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 hover:shadow-md transition">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                        <Icon name="certificate" className="w-6 h-6 text-amber-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800">{c.title}</h3>
                        <p className="text-sm text-slate-400">{c.issuer}</p>
                        <p className="text-xs text-slate-300 mt-0.5">{c.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* GOALS */}
          {activeSection === "goals" && (
            <>
              <h1 className="text-2xl font-bold text-slate-800">Goals</h1>
              <div className="space-y-3">
                {goals.map((g, i) => (
                  <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center flex-shrink-0">
                        <Icon name="target" className="w-5 h-5 text-pink-500" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-800">{g.title}</h3>
                        <p className="text-xs text-slate-400">Deadline: {g.deadline}</p>
                      </div>
                      <span className="text-lg font-bold text-slate-700">{g.progress}%</span>
                    </div>
                    <ProgressBar value={g.progress} color="bg-pink-400" />
                  </div>
                ))}
              </div>
            </>
          )}

        </div>
      </main>
    </div>
  );
}