"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";

interface GsapButtonProps {
  href?: string;
  onClick?: (e?: React.MouseEvent) => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "brand";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function GsapButton({
  href,
  onClick,
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled = false,
}: GsapButtonProps) {
  const containerRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);

  // Recursively flatten fragments so conditional or grouped children are recognized
  const flattenChildren = (nodes: React.ReactNode): React.ReactNode[] => {
    return React.Children.toArray(nodes).flatMap((child) => {
      if (React.isValidElement(child) && child.type === React.Fragment) {
        return flattenChildren((child.props as { children?: React.ReactNode }).children);
      }
      return [child];
    });
  };

  const childrenArray = flattenChildren(children);
  const hasMultiple = childrenArray.length > 1;
  const textChild = hasMultiple ? childrenArray[0] : null;
  const iconChild = hasMultiple ? childrenArray.slice(1) : null;

  useEffect(() => {
    const el = containerRef.current;
    return () => {
      if (el) gsap.killTweensOf(el);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (disabled) {
      e.preventDefault();
      return;
    }

    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { scale: 0.97 },
        { scale: 1, duration: 0.2, ease: "power1.out" }
      );
    }

    if (onClick) {
      onClick(e);
    }
  };

  const sizeStyles = {
    sm: "pl-3 sm:pl-4 pr-1 sm:pr-1.5 py-1 sm:py-1.5 gap-2 sm:gap-3 text-[11px] sm:text-sm",
    md: "pl-3.5 sm:pl-5 pr-1 sm:pr-1.5 py-1 sm:py-1.5 gap-2.5 sm:gap-4 text-xs sm:text-sm",
    lg: "pl-4 sm:pl-6 pr-1 sm:pr-2 py-1 sm:py-2 gap-2.5 sm:gap-4 text-xs sm:text-base",
  }[size];

  const circleSizeStyles = {
    sm: "w-6 h-6 sm:w-8 sm:h-8",
    md: "w-6 h-6 sm:w-9 sm:h-9",
    lg: "w-7 h-7 sm:w-10 sm:h-10",
  }[size];

  const baseStyles =
    "group relative inline-flex items-center justify-between rounded-full font-bold tracking-[-0.01em] transition-colors duration-200 border cursor-pointer select-none shadow-none";

  const variantStyles = {
    primary:
      "bg-[#024CAA] text-white border-[#024CAA] hover:bg-[#0360D6] hover:border-[#0360D6] shadow-[0_8px_24px_rgba(2,76,170,0.3)]",
    secondary:
      "bg-[#060771] text-white border-[#060771] hover:bg-[#0b0da3] hover:border-[#0b0da3] shadow-[0_8px_24px_rgba(6,7,113,0.35)]",
    outline:
      "bg-transparent text-white border-white/20 hover:bg-[#024CAA] hover:text-white hover:border-[#024CAA]",
    brand:
      "bg-[#024CAA] text-white border-[#024CAA] hover:bg-[#0360D6] hover:border-[#0360D6] shadow-[0_8px_24px_rgba(2,76,170,0.3)]",
  }[variant];

  const content = (
    <>
      {hasMultiple && textChild && iconChild ? (
        <>
          <span className="relative z-10 whitespace-nowrap leading-none pointer-events-none">
            {textChild}
          </span>
          <span
            className={`relative z-10 ${circleSizeStyles} rounded-full bg-white text-zinc-950 flex items-center justify-center overflow-hidden shrink-0 pointer-events-none`}
          >
            {disabled ? (
              <span className="inline-flex items-center justify-center">{iconChild}</span>
            ) : (
              <>
                <span className="inline-flex items-center justify-center transition-all duration-300 ease-out group-hover:translate-x-7 group-hover:opacity-0">
                  {iconChild}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inline-flex items-center justify-center -translate-x-7 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                >
                  {iconChild}
                </span>
              </>
            )}
          </span>
        </>
      ) : (
        <span className="relative z-10 flex items-center justify-center gap-2 leading-none">
          {children}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        ref={containerRef as React.Ref<HTMLAnchorElement>}
        href={href}
        onClick={handleClick}
        className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={containerRef as React.Ref<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${disabled ? "opacity-60 cursor-not-allowed" : ""} ${className}`}
    >
      {content}
    </button>
  );
}
