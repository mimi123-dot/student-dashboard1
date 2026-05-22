export default function SkillsSection({ skills }) {
return (
    <div className="bg-white p-5 rounded-2xl shadow">
    <h2 className="text-xl font-bold mb-4">Skills</h2>

    {skills.map((s, i) => (
        <div key={i} className="mb-3">
        <div className="flex justify-between">
            <span>{s.name}</span>
            <span>{s.level}%</span>
        </div>

        <div className="w-full bg-gray-200 h-2 rounded">
            <div
            className="bg-blue-500 h-2 rounded"
            style={{ width: `${s.level}%` }}
            ></div>
        </div>
        </div>
    ))}
    </div>
);
}