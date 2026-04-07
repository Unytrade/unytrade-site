interface StatCardProps {
  value: string;
  label: string;
}

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="text-center">
      <div className="text-5xl md:text-6xl font-bold text-white mb-2">
        {value}
      </div>
      <div className="text-white/60 text-sm md:text-base">{label}</div>
    </div>
  );
}
