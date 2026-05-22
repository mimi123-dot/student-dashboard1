export default function ProjectsSection({ projects }) {
return (
    <div className="bg-white p-5 rounded-2xl shadow xl:col-span-2">
    <h2 className="text-xl font-bold mb-4">Projects</h2>

    {projects.map((p, i) => (
        <div key={i} className="border p-4 rounded-xl mb-3">
        <h3 className="font-bold">{p.title}</h3>
        <p className="text-sm text-gray-500">{p.status}</p>

        <div className="flex gap-2 mt-2 flex-wrap">
            {p.tech.map((t, j) => (
            <span key={j} className="bg-gray-100 px-2 py-1 text-sm rounded">
                {t}
            </span>
            ))}
        </div>
        </div>
    ))}
    </div>
);
}