"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Seconds to wait before the element animates in. */
  delay?: number;
  /** Distance in px the element travels up while fading in. */
  distance?: number;
};

/**
 * Fades and lifts children into view the first time they scroll on screen.
 * Respects the OS reduced-motion setting by rendering them in place.
 */
export function Reveal({ delay = 0, distance = 24, ...props }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  );
}
