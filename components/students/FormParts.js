export function Field({ label, required, error, children }) {
  return <div><label className="text-sm font-medium text-text-secondary mb-1 block">{label} {required && <span className="text-red-500">*</span>}</label>{children}{error && <p className="text-xs text-red-500 mt-1">{error}</p>}</div>;
}

export function SectionTitle({ title }) {
  return <div className="border-b border-border pb-2 mb-4"><h3 className="text-sm font-semibold text-text-primary uppercase tracking-wide">{title}</h3></div>;
}
