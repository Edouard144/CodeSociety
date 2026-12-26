import type { AnchorHTMLAttributes } from "react";

// Keep the whole target stable for pointer and keyboard users.
export function MagneticLink({
  className,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...props} className="magnetic-link">
      <span className={className}>{children}</span>
    </a>
  );
}
