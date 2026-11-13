export default function CompetencyBar({ icon, iconBg, title, level, levelLabel, barColor, percent }) {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
      <div className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center text-xl ${iconBg}`}>
        {icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap justify-between items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-sm font-medium text-gray-800">{title}</span>
          <span className="text-sm font-semibold text-gray-900">Nível {level}</span>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full">
          <div className={`h-1.5 rounded-full ${barColor}`} style={{ width: `${percent}%` }} />
        </div>
        <span className="text-xs text-gray-500">{percent}% · {levelLabel}</span>
      </div>
    </div>
  );
}