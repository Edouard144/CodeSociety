import type { AnchorHTMLAttributes, PointerEvent } from "react";

function followPointer(event: PointerEvent<HTMLAnchorElement>) {
  if (
    event.pointerType !== "mouse" ||
    !window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches
  )
    return;

  const link = event.currentTarget;
  const bounds = link.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  link.style.setProperty("--pull-x", `${8 * x}px`);
  link.style.setProperty("--pull-y", `${6 * y}px`);
}

function releasePointer(event: PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.style.removeProperty("--pull-x");
  event.currentTarget.style.removeProperty("--pull-y");
}

export function MagneticLink({
  className,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      {...props}
      className="magnetic-link"
      onPointerMove={followPointer}
      onPointerLeave={releasePointer}
      onPointerCancel={releasePointer}
    >
      <span className={className}>{children}</span>
    </a>
  );
}
