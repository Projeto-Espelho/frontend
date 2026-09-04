export default function CompetencyCard({ icon, title, description, bgColor }) {
  return (
    <div className={`rounded-xl p-5 ${bgColor} border border-gray-100`}>
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}