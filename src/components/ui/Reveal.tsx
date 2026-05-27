"use client";

import { motion, type MotionProps } from "motion/react";
import { cn } from "@/lib/utils";

type Props = MotionProps & {
  className?: string;
  delay?: number;
  y?: number;
  children: React.ReactNode;
};

export function Reveal({
  className,
  delay = 0,
  y = 16,
  children,
  ...rest
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
