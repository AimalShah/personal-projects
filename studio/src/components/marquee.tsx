"use client"

import { motion } from "motion/react"

// const marqueeVar = {
//     aniamte : {
//         x: [0, -1035],
//         transition : {
//             x : {
//                 repeat : Infinity,
//                 repeatType  : "loop",
//                 duration : 5,
//                 ease: "linear"
//             }
//         }
//     }
// };


export default function Marquee(){
    return(
        <div>
            <motion.div 
            className="">
            <h1 className="text-7xl text-center my-[20px] font-champion leading-tight uppercase text-primary text-wrap">Crafting Future-Ready Websites with Style!</h1>
            </motion.div>
        </div>
    )
}