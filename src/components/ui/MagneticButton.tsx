"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface BaseProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  ariaLabel?: string;
  id?: string;
}

interface LinkVariantProps extends BaseProps {
  href: string;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  type?: never;
  disabled?: never;
  target?: string;
  rel?: string;
}

interface ButtonVariantProps extends BaseProps {
  href?: never;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  target?: never;
  rel?: never;
}

export type MagneticButtonProps = LinkVariantProps | ButtonVariantProps;

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    className = "",
    strength = 0.24,
    ariaLabel,
    id,
  } = props;

  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 24, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 280, damping: 24, mass: 0.35 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(Math.max(-10, Math.min(10, offsetX)));
    rawY.set(Math.max(-8, Math.min(8, offsetY)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const isLink = (p: MagneticButtonProps): p is LinkVariantProps =>
    typeof p.href === "string";

  return (
    <motion.div
      ref={containerRef}
      style={prefersReducedMotion ? undefined : { x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-block"
    >
      {isLink(props) ? (
        <a
          id={id}
          href={props.href}
          target={props.target}
          rel={props.rel}
          aria-label={ariaLabel}
          onClick={props.onClick}
          className={`inline-flex items-center justify-center gap-2.5 transition-colors duration-200 active:scale-[0.985] ${className}`}
        >
          {children}
        </a>
      ) : (
        <button
          id={id}
          type={props.type ?? "button"}
          disabled={props.disabled}
          aria-label={ariaLabel}
          onClick={props.onClick}
          className={`inline-flex cursor-pointer items-center justify-center gap-2.5 transition-colors duration-200 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
