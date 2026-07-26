"use client";

import {  motion } from "motion/react";

const backgroundVariant = {
    initial: {
    },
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
    }
};

const firstTextVariant = {
    initial: {
      y: 0,
    },
    hover: {
      y: -40,
      transition: {
        duration: 1.125,
        ease: [0.19, 1, 0.22, 1],
      },
    },
    animate: {
      y: 0,
      transition: {
        duration: 1.125,
        ease: [0.19, 1, 0.22, 1],
      },
    },
  };


  const secondTextVariant = {
    initial: {
      y: 40,
    },
    hover: {
      y: 0,
      transition: {
        duration: 1.125,
        ease: [0.19, 1, 0.22, 1],
      },
    },
    animate: {
      y: 40,
      transition: {
        duration: 1.125,
        ease: [0.19, 1, 0.22, 1],
      },
    },
  };

export default function Button({children} : {children : string;}){
    return (
        <button 
        
        className="py-2 rounded-xl">
          <motion.button 
          initial="initial"
          whileHover="hover"
          animate="animate"
          variants={backgroundVariant}
          className="overflow-hidden relative">
            <motion.p 
            variants={firstTextVariant}
            className="text-white">{children}</motion.p>
            <motion.p
            variants={secondTextVariant}
            className="absolute top-0 left-0 text-[#EB5939]">
              {children}
            </motion.p>
          </motion.button> 
        </button>
      );
}      