import { ReactNode } from "react";
import clsx from "clsx";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export default function Container({
  children,
  className,
}: ContainerProps) {
  return (
    <div
      className={clsx(
        "mx-auto w-full px-6 lg:px-11",
        className
      )}
      style={{ maxWidth: "var(--container-width)" }}
    >
      {children}
    </div>
  );
}