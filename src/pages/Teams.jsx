import { teams } from "../data/sample.js";

export default function Teams() {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Teams</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {teams.map((t) => (
          <div key={t.code} className="bg-card border border-border rounded-2xl p-6 text-center shadow-elegant">
            <div className="size-16 mx-auto rounded-full grid place-items-center font-bold text-xl text-white" style={{ background: t.color }}>
              {t.code}
            </div>
            <div className="mt-3 font-semibold">{t.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
