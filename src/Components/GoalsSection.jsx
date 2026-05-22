export default function GoalsSection({ goals }) {
return (
    <div className="bg-white p-5 rounded-2xl shadow mt-6">
    <h2 className="text-xl font-bold mb-4">Goals</h2>

    <div className="grid md:grid-cols-2 gap-4">
        {goals.map((g, i) => (
        <div key={i} className="border p-3 rounded-xl">
            <h3 className="font-bold">{g.title}</h3>
            <p className="text-sm text-gray-500">{g.deadline}</p>

            <div className="w-full bg-gray-200 h-2 mt-2 rounded">
            <div
                className="bg-pink-500 h-2 rounded"
                style={{ width: `${g.progress}%` }}
            ></div>
            </div>
        </div>
        ))}
    </div>
    </div>
);
}