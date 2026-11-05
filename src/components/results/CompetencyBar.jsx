import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { useTheme } from '../../hooks/useTheme';

// Rótulos curtos pra não cortarem em tela de celular
const SHORT_LABELS = {
  conscienciosidade: 'Conscienciosidade',
  extroversao: 'Extroversão',
  neuroticismo: 'Estab. emocional',
};

export default function CompetencyRadar({ results }) {
  const { isDark } = useTheme();
  const textColor = isDark ? '#d1d5db' : '#4b5563';
  const gridColor = isDark ? '#374151' : '#e5e7eb';
  const accent = isDark ? '#c084fc' : '#6b21a8';

  const data = results.map((r) => ({
    subject: SHORT_LABELS[r.id] ?? r.title,
    value: r.percent,
  }));

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="65%">
          <PolarGrid stroke={gridColor} />
          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: textColor }} />
          <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            dataKey="value"
            stroke={accent}
            fill={accent}
            fillOpacity={0.3}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}