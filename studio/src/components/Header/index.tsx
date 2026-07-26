"use client";
import { useState } from "react";
import "./header.css";
import { AnimatePresence } from "motion/react";
import Nav from "./nav";

export default function Header() {
  const [isActive, setIsActive] = useState<boolean>(false);

  return (
    <>
      <div
        onClick={() => setIsActive(!isActive)}
        className="fixed right-0 top-5 m-[20px] z-20 w-[80px] h-[80px] rounded-[50%] cursor-pointer bg-[#EB5939] flex justify-center items-center"
      >
        <div className={`burger ${isActive ? "burgerActive" : ""}`}></div>
      </div>

      <AnimatePresence mode="wait">{isActive && <Nav />}</AnimatePresence>
    </>
  );
}
