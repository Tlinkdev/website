import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
  distance?: number;
}

export const ScrollReveal = ({ 
  children, 
  width = "100%", 
  delay = 0.2,
  direction = "up",
  duration = 0.5,
  distance = 50
}: ScrollRevealProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const directionOffset = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
  };

  return (
    <div ref={ref} style={{ position: "relative", width, overflow: "visible" }}>
      <motion.div
        initial={{ 
          opacity: 0, 
          ...directionOffset[direction]
        }}
        animate={isInView ? { 
          opacity: 1, 
          x: 0, 
          y: 0 
        } : {}}
        transition={{ 
          duration, 
          delay,
          ease: [0.21, 0.47, 0.32, 0.98]
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
