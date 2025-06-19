"use client";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Heart } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { motion } from "motion/react";

export default function Page() {
  const router = useRouter();
  const [saved, setSaved] = useState<boolean>(false);
  return (
    <motion.div
      initial={{
        x: "100%",
        opacity: 0,
      }}
      animate={{
        x: 0,
        opacity: 1,
      }}
      transition={{
        type: "tween",
        duration: 0.4,
        ease: "easeInOut",
      }}
      className="relative min-h-screen flex flex-col"
    >
      <div
        onClick={() => router.back()}
        className="rounded-full cursor-pointer size-12 bg-gray-100 absolute top-3 grid place-items-center left-3"
      >
        <ChevronLeft />
      </div>
      <div
        onClick={() => setSaved((prev) => !prev)}
        className="rounded-full cursor-pointer size-12 bg-gray-300 text-red-500 absolute top-55 grid place-items-center right-3"
      >
        <Heart className={`${saved ? "fill-red-500" : ""}`} />
      </div>
      <div className="w-screen">
        <Image
          className="size-full"
          src="/profile.png"
          alt="profile image"
          height={500}
          width={500}
        />
      </div>
      <div className="p-5 space-y-5">
        <div className="flex justify-between items-center ">
          <h2 className="text-2xl font-bold text-nacos">Nnamdi Egenti</h2>
          <span className="pr-3">300 Level</span>
        </div>
        <Button className="w-full h-14 !text-lg bg-nacos">Vote Now</Button>
      </div>
      <div className="flex-grow bg-orange-500">
        <h3>profile</h3>
      </div>
    </motion.div>
  );
}
