'use client'

import { AnimatePresence, useScroll , useMotionValueEvent } from "motion/react"
import Navbar from "./navbar"
import Header from "./Header"
import { useState } from "react"


export default function TopBar(){
    const [hidden , setHidden] = useState<boolean>(true);
    const {scrollY} = useScroll();

  useMotionValueEvent(scrollY, "change" , (latest : number) => {
    if(latest > 600) 
        setHidden(false)
    else
        setHidden(true)
  })

   return( <>
    <Navbar/>
    <AnimatePresence mode="wait">
       {!hidden && <Header />}
    </AnimatePresence>
    </>
   )
}