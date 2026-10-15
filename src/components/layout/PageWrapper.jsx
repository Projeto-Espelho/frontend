export default function PageWrapper({ children, className = '' }) {
  return (
    <main className={`w-full max-w-3xl mx-auto px-8 py-8 pb-24 ${className}`}>
      {children}
    </main>
  );
}
