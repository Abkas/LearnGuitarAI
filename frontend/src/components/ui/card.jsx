export function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`soft-card rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardContent({ children, className = "", ...props }) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}
