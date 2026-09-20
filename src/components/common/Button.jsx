const variants = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-indigo-300',
  secondary: 'bg-white text-indigo-700 border border-indigo-200 hover:bg-indigo-50',
  ghost: 'bg-transparent text-slate-600 hover:bg-slate-100',
};

export default function Button({
  variant = 'primary',
  fullWidth = true,
  className = '',
  children,
  ...props
}) {
  return (
    <button
      className={`${fullWidth ? 'w-full' : ''} py-4 px-5 rounded-xl font-semibold transition-colors disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
