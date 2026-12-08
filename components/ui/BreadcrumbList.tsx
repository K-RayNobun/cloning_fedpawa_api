import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbListProps {
  items: BreadcrumbItem[];
}

export default function BreadcrumbList({ items }: BreadcrumbListProps) {
  return (
    <nav
      style={{
        padding: "16px 20px",
        fontSize: "0.85rem",
        color: "var(--color-text-muted, #6b7280)",
      }}
      aria-label="Fil d'Ariane"
    >
      <ol
        style={{
          listStyle: "none",
          display: "flex",
          gap: "8px",
          padding: 0,
          margin: 0,
          flexWrap: "wrap",
        }}
      >
        {items.map((item, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
            }}
          >
            {i > 0 && (
              <span style={{ color: "var(--color-gold, #D4AF37)", marginRight: "4px" }}>
                ›
              </span>
            )}
            {i === items.length - 1 ? (
              <span
                style={{
                  color: "var(--color-heading, #0A1424)",
                  fontWeight: 600,
                }}
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                style={{
                  color: "var(--color-primary, #15294D)",
                  textDecoration: "none",
                }}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
