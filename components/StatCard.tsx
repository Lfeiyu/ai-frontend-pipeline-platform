interface StatCardProps {
  label: string;
  value: string;
  description: string;
}

export function StatCard({ label, value, description }: StatCardProps) {
  return (
    <section className="card">
      <p className="stat-number">{value}</p>
      <p className="stat-label">{label}</p>
      <p className="description">{description}</p>
    </section>
  );
}
