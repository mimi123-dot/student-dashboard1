export default function CertificatesSection({ certificates }) {
return (
    <div className="bg-white p-5 rounded-2xl shadow">
    <h2 className="text-xl font-bold mb-4">Certificates</h2>

    {certificates.map((c, i) => (
        <div key={i} className="border p-3 rounded mb-3">
        <h3 className="font-bold">{c.title}</h3>
        <p className="text-sm text-gray-500">
            {c.issuer} • {c.date}
        </p>
        </div>
    ))}
    </div>
);
}