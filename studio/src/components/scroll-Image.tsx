"use client";

import { useScroll } from "motion/react";
import { motion } from "motion/react";
import { useTransform , useMotionTemplate} from "motion/react";
import { useRef } from "react";

export default function ScrollImage() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const scale1 = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale2 = useTransform(scrollYProgress , [0,1], [40 , 0])

  const clipPath = useMotionTemplate `inset(10% ${scale1}% ${scale2}% ${scale1}%)`;

  return (
    <div
      ref={container}
      className="relative h-[250vh]  overflow-clip flex justify-center"
    >
      <motion.div
        style={{
          clipPath,
          backgroundImage:
            "url(https://images.unsplash.com/photo-1460186136353-977e9d6085a1?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
        className="sticky top-0 h-[90vh] max-w-full min-w-full bg-red-500"
      ></motion.div>
    </div>
  );
}
