"use client";
import { ChartNoAxesCombined, Home, Inbox, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

const navItems = [
  {
    icon: Home,
    label: "home",
  },
  {
    icon: ChartNoAxesCombined,
    label: "chart",
  },
  {
    icon: Inbox,
    label: "ballot",
  },
  {
    icon: User,
    label: "profile",
  },
];
export default function BottomNav() {
  const [active, setActive] = useState(false);
  const pathname = usePathname();
  const [scrollHeight, setScrollHeight] = useState(0);
  const [navVisible, setNavVisible] = useState(true);

  useEffect(() => {
    const navRoutes = ["/home", "/chart", "/ballot", "/profile"];
    navRoutes.some((route) => pathname.startsWith(route) && setActive(true));

    function handleScroll() {
      setScrollHeight(window.scrollY);
      if (scrollHeight < window.scrollY) {
        setNavVisible(false);
      } else {
        setNavVisible(true);
      }
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname, scrollHeight]);

  if (pathname.includes("/candidate") || pathname.includes("/sign-in")) {
    return;
  }

  return (
    <div
      className={`bg-white flex inset-shadow-nacos/50 inset-shadow-2xs justify-around items-center w-full h-[10vh] fixed z-20 bottom-0 left-0 transition-all duration-400 ease-in-out ${
        navVisible ? "translate-y-0" : "translate-y-[100%]"
      }`}
    >
      {navItems.map((item) => (
        <Link
          href={`/${item.label}`}
          className={`flex flex-col items-center capitalize ${
            active && pathname.includes(item.label)
              ? "text-nacos"
              : " text-gray-800"
          }`}
          key={item.label}
        >
          <item.icon size={30} />
          <span className="text-lg font-medium">{item.label}</span>
        </Link>
      ))}
    </div>
  );
}
