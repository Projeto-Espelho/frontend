import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';

export default function CompetencyRadar({ results }) {
  const data = results.map(({ title, percent }) => ({
    subject: {
      'Criatividade, Originalidade e Iniciativa': 'Criatividade',
      'Resolução de Problemas Complexos': 'Problemas',
      'Pensamento Crítico e Inovação': 'Pensamento Crítico',
    }[title] || title,
    score: percent,
    fullMark: 100,
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={data} cx="50%" cy="50%" outerRadius="68%">
        <PolarGrid stroke="#e2e8f0" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11 }} />
        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
        <Radar
          name="Desempenho"
          dataKey="score"
          stroke="#7e22ce"
          fill="#a855f7"
          fillOpacity={0.28}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}