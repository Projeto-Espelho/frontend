import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';

// Rótulos curtos pra não cortarem em tela de celular
const SHORT_LABELS = {
  conscienciosidade: 'Conscienciosidade',
  extroversao: 'Extroversão',
  neuroticismo: 'Estab. emocional',
};

export default function CompetencyRadar({ results }) {
  const data = results.map((r) => ({
    subject: SHORT_LABELS[r.id] ?? r.title,
    value: r.percent,
  }));

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="65%">
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#4b5563' }} />
          <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            dataKey="value"
            stroke="#6b21a8"
            fill="#6b21a8"
            fillOpacity={0.3}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}