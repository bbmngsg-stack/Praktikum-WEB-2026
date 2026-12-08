"use client";
import { motion, useReducedMotion } from "motion/react";
export function AnimatedCard({children, index = 0}: {children: React.ReactNode; index?: number}) { const reduced = useReducedMotion(); return <motion.div className="animated-card" initial={reduced ? false : {opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.35, delay:reduced ? 0 : index * 0.06}} whileHover={reduced ? undefined : {y:-4}}>{children}</motion.div>; }
