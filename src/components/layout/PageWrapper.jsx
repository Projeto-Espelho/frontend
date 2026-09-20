export default function PageWrapper({ children, className = '' }) {
  return (
    <main className={`w-full max-w-md mx-auto px-5 py-8 pb-24 ${className}`}>
      {children}
    </main>
  );
}
