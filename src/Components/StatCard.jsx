export default function StatCard({ title, value, icon, color }) {
return (
    <div className="bg-white p-5 rounded-2xl shadow">
    <div className="flex justify-between items-center">
        <div>
        <p className="text-gray-500">{title}</p>
        <h2 className="text-2xl font-bold">{value}</h2>
        </div>

        <div className={`text-3xl bg-gradient-to-r ${color} p-3 rounded-xl text-white`}>
        {icon}
        </div>
    </div>
    </div>
);
}