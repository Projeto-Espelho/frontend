const variants = {
  primary: 'bg-purple-700 text-white hover:bg-purple-800 disabled:bg-purple-300',
  secondary: 'bg-white text-purple-800 border border-purple-200 hover:bg-purple-50',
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
      type="button"
      className={`${fullWidth ? 'w-full' : ''} py-4 px-5 rounded-xl font-semibold transition-colors disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}