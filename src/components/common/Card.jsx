export default function Card({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag
      className={`bg-white rounded-2xl border border-slate-200 p-5 shadow-sm ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
