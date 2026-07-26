import Link from "next/link";
import { motion } from "motion/react";
import { slide, scale } from "@/components/Header/anim";
import "./link.css";

export default function Links({ data, isActive, setSelectedIndicator }: {
  data : {
    title : string;
    href  : string;
    index : number;
  };
  isActive : string;
  setSelectedIndicator : (i : string) => void;
}) {
  const { title, href, index } = data;

  return (
    <motion.div
      className={"link"}
      onMouseEnter={() => {
        setSelectedIndicator(href);
      }}
      custom={index}
      variants={slide}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <motion.div
        variants={scale}
        animate={isActive === href ? "open" : "closed"}
        className={"indicator"}
      ></motion.div>
      <Link href={href}>{title}</Link>
    </motion.div>
  );
}
