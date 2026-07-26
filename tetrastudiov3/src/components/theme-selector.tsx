"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Themeselector() {
  const { setTheme , theme} = useTheme();
  const darkTheme: boolean = theme === "dark";
  const lightTheme: boolean = theme === "light";
  console.log(theme);

    


  return (
    <div className="flex gap-2">
      <div
        className={
          darkTheme
            ? "rounded-md border-2 border-blue-400 p-2"
            : "cursor-pointer rounded-md p-2 hover:border-2"
        }
        onClick={() => setTheme("dark")}
      >
        <img
          src={
            "https://utfs.io/f/1b11c3d4-1c94-49c7-8670-bc80d7dd1ca8-o7ibke.png"
          }
          width={300}
          height={400}
          alt="dark"
          className="rounded-md border"
        />
      </div>

      <div
        className={
          lightTheme
            ? "rounded-md border-2 border-blue-400 p-2"
            : "cursor-pointer rounded-md p-2 hover:border-2"
        }
        onClick={() => setTheme("light")}
      >
        <img
          src={
            "https://utfs.io/f/938d875b-d1e2-48da-a7bb-b8c904cf7ce4-o7iyko.png"
          }
          width={300}
          height={400}
          alt="dark"
          className="rounded-md border"
        />
      </div>
    </div>
  );
}
