export default function Badge({ variant = 'version', children }) {
  const styles = {
    version: 'bg-[#EFF7CF] text-[#073042] border border-[#073042]/20',
    stable: 'bg-gray-100 text-gray-600 border border-gray-200',
    alpha: 'bg-amber-50 text-amber-700 border border-amber-200',
    deprecated: 'bg-red-50 text-red-600 border border-red-200',
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium font-[Inter] ${styles[variant] ?? styles.version}`}
    >
      {children}
    </span>
  )
}
