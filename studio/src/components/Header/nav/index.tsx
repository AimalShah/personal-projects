'use client'
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { menuSlide } from "../anim";
import Links from "./link";
import "./nav.css"

const navItems = [
    {
      title: "Home",
  
      href: "/",
    },
  
    {
      title: "Work",
  
      href: "/work",
    },
  
    {
      title: "About",
  
      href: "/about",
    },
  
    {
      title: "Contact",
  
      href: "/contact",
    },
  ];
  

  
  export default function Nav(){
      const pathname = usePathname();
      const [selectedIndicator , setSelectedIndicator] = useState<string>(pathname);
      console.log("selected" , selectedIndicator)
  
      return(
          <motion.div
            variants={menuSlide}
              initial="initial"
              animate="enter"
              exit="exit"
              className="menu"
          >
              <div className="body">
                  <div
                  onMouseLeave={() => {setSelectedIndicator(pathname)}}
                  className="nav"
                  >
                  <div className="header">
                      <p>navigation</p>
                  </div>
                  {
                      navItems.map((data, index) => (
                          <Links
                          key={index}
                          data={{...data, index}}
                          isActive={selectedIndicator}
                          setSelectedIndicator={setSelectedIndicator}
                          >
                          
                          </Links>
                      ))
                  }
                  </div>
                  <div className="footer">
                    <a href="">Facebook</a>
                    <a href="">Instagram</a>
                    <a href="">Twitter</a>
                    <a href="">LinkedIn</a>
                  </div>
              </div>
          </motion.div>
      )
  }
  