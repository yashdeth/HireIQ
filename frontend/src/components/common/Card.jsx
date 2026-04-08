export function Card({ children, className = '', title = null, subtitle = null }) {
  return (
    <div className={`card p-5 ${className}`}>
      {title && (
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
          {subtitle && <p className="text-sm text-neutral-500 dark:text-neutral-400">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
}

export default Card;