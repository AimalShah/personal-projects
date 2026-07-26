"use client";

import Button from "./button";
import { motion } from "motion/react";

const backgroundVariant = {
  initial: {},
  hover: {
    transition: {
      delay: 0.1,
      
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
  animate: {
    transition: {
      delay: 0.1,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
};

const Var1 = {
  initial: {
    y: 0,
    transition: {
      delay: 0.1,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
  hover: {
    y: [0, -20, 0],
    color: ["#fff", "#EB5939", "#fff"],
    transition: {
      delay: 0.1,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
  animate: {
    y: 0,
    transition: {
      delay: 0.1,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
};

const Var2 = {
  initial: {
    y: 0,
    transition: {
      delay: 0.2,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
  hover: {
    y: [0, -20, 0],
    color: ["#fff", "#EB5939", "#fff"],
    transition: {
      delay: 0.2,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
  animate: {
    y: 0,
    transition: {
      delay: 0.2,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
};

const Var3 = {
  initial: {
    y: 0,
    transition: {
      delay: 0.3,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
  hover: {
    y: [0, -20, 0],
    color: ["#fff", "#EB5939", "#fff"],
    transition: {
      delay: 0.3,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
  animate: {
    y: 0,
    transition: {
      delay: 0.3,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
};

const Var4 = {
  initial: {
    y: 0,
    transition: {
      delay: 0.4,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
  hover: {
    y: [0, -20, 0],
    color: ["#fff", "#EB5939", "#fff"],
    transition: {
      delay: 0.4,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
  animate: {
    y: 0,
    transition: {
      delay: 0.4,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  },
};

export default function Navbar() {
  return (
    <header className="px-8 py-6 sm:hidden hidden lg:block md:block xl:block">
      <div className="flex justify-between items-center">
        <motion.h1
          variants={backgroundVariant}
          initial="initial"
          whileHover="hover"
          animate="animate"
          className="flex font-champion text-4xl font-bold uppercase p-4 cursor-pointer"
        >
          <motion.div variants={Var1}>L</motion.div>
          <motion.div variants={Var2}>O</motion.div>
          <motion.div variants={Var3}>G</motion.div>
          <motion.div variants={Var4}>O</motion.div>
        </motion.h1>

        <nav className="flex gap-4 text-2xl items-center">
          <Button>Home</Button>
          <Button>About</Button>
          <Button>Portfolio</Button>
          <Button>Contact</Button>
        </nav>
      </div>
    </header>
  );
}
