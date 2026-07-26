"use client";

import Marquee from "@/components/marquee";
import Paragraph from "@/components/paragraph";
import ScrollImage from "@/components/scroll-Image";
import Testimonials from "@/components/testimonials";

export default function Home() {
  return (
    <main className="">
      <div className="space-y-10 h-screen mt-10 py-20 px-6">
        <div className="flex justify-end">
          <Marquee />
        </div>
        <div className="flex justify-center ">
          <p className="text-[3vw] xl:text-4xl xl:leading-normal leading-8 w-[70%] text-center">
            From custom web applications to advanced mobile solutions, we
            develop the tools that help businesses adapt and grow.
          </p>
        </div>

        <div className="flex justify-center">
          <button className="text-xl p-6 border rounded-full hover:bg-primary">
            View Our Work <sup>4</sup>
          </button>
        </div>
      </div>

      <div>
        <ScrollImage />
      </div>

      <div className=" mt-40">
        <Paragraph paragraph="Our clients are ambitious, forward thinking, and want to create change for good."/>
      
        <div className="relative px-6">
        <Testimonials/>
        </div>
      </div>

      <div className="h-screen font-champion text-center">
        About Sec
      </div>
    </main>
  );
}
