"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
}

export function CTAButton({ href, children, variant = "primary", className = "", onClick }: CTAButtonProps) {
  const baseClasses = "inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-medium transition-all duration-300";
  
  const variants = {
    primary: "bg-gradient-primary text-white hover:glow-violet hover:-translate-y-0.5",
    secondary: "bg-transparent border border-white/12 text-white hover:border-white hover:bg-white/5 hover:-translate-y-0.5",
  };

  return (
    <Link href={href} onClick={onClick}>
      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={`${baseClasses} ${variants[variant]} ${className}`}
      >
        {children}
      </motion.button>
    </Link>
  );
}
