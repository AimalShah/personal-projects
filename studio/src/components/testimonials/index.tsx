"use client";

import { useScroll } from "motion/react";
import { Project, projects } from "../../../utils/mockdata";
import Card from "./Card/card";
import { useRef } from "react";

export default function Testimonials() {
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,

    offset: ["start end", "start start"],
  });
  return (
    <section ref={container} className=" mt-[10vh] relative mb-[5vh]">
      {projects.map((project: Project, i: number) => (
        <Card
          i={i}
          key={`p_${i}`}
          {...project}
          progress={scrollYProgress}
          range={[i * 0.25, 1]}
          targetScale={1 - ((projects.length - i) *0.05)}
        />
      ))}
    </section>
  );
}
