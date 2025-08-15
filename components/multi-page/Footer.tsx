"use client";
import { usePathname } from "next/navigation";
import React from "react";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.includes("/sign-in")) {
    return;
  }
  return (
    <footer className="bg-nacos/5 p-7">
      <div className="container mx-auto text-center flex flex-col items-center gap-2">
        <span>Made with ❤️</span>
        <span className="text-sm  text-gray-500">
          Office of the Director of Software
        </span>
        <span className="text-sm text-gray-500">
          &copy;{new Date().getFullYear()} NACOS E-Voting System. All rights
          reserved.
        </span>
      </div>
    </footer>
  );
}
