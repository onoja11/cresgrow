export function SectionLabel({ children, number }) {
  return (
    <div className="eyebrow">
      <span className="tiny-square" />
      {children}
      {number && <span className="section-number">/{number}</span>}
    </div>
  );
}