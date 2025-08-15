"use client";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Heart, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { motion } from "motion/react";
import ReactMarkdown from "react-markdown";
import ConfirmationDialog from "@/components/multi-page/ConfirmationDialog";

const manifesto = `
# A Vote for Voice, Visibility, and Change

Dear colleagues and fellow students,

My name is **Chidera Eze**, a 300 Level student of the Department of Computer Science, and I’m humbly running for the office of **President** of our Student Union Government.

Over the past three years, I’ve listened to your concerns, participated in your struggles, and witnessed the incredible strength of our student body. I believe it’s time for leadership that not only listens but acts — transparently, fearlessly, and with heart.

---

## ✊ My Mission

To build a student government that works **for every student**, ensuring that no voice is too small to be heard.

---

## 🔑 What I Plan to Do


- **Transparent Reporting**: Publish monthly updates on union decisions and funds usage  
- **Tech Integration**: Launch a campus-wide portal for reporting issues and accessing union services  
- **Better Representation**: Create student-led committees by faculty to ensure all departments are heard  
- **Student Welfare**: Push for 24-hour reading rooms and better Wi-Fi in lecture halls and hostels  

---

## 🧠 My Experience

- Class Representative, 200L–300L  
- Organizer, UNN HackFest 2024  
- Member, Hostel Welfare Committee  

---

I’m not promising perfection — I’m promising **action**, **collaboration**, and **accountability**. If elected, I will serve you with integrity and focus.

Thank you, and may your voice be heard in this election.

**#TeamChideraForChange**

Respectfully,  
**Chidera Eze**  
Dept. of Computer Science, 300L
`;

const profileDetails = [
  {
    title: "full name",
    value: "nnamdi egenti james",
  },
  {
    title: "level",
    value: "300",
  },
  {
    title: "department",
    value: "computer science",
  },
  {
    title: "position contested",
    value: "director of software 2",
  },
];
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
      <div>
        <Image
          className="size-full"
          src="/profile.png"
          alt="profile image"
          height={500}
          width={500}
        />
      </div>
      <div className="p-5 space-y-7">
        <div className="flex justify-between items-center ">
          <h2 className="text-3xl font-bold text-nacos">Nnamdi Egenti</h2>
          <span className="pr-3">300 Level</span>
        </div>
        <ConfirmationDialog>
          <Button className="w-full h-14 !text-lg bg-nacos">
            Add to Ballot
          </Button>
        </ConfirmationDialog>
      </div>
      <div className="flex-grow px-3 pb-7  space-y-5">
        <h3 className="text-2xl  px-1 py-2 font-bold  text-gray-800 capitalize">
          profile
        </h3>
        <div className="min-h-40 border space-y-2  py-5 px-3 capitalize border-nacos/30 rounded-lg shadow-md">
          <h4 className="text-center text-xl font-semibold border-b pb-2">
            <span className="text-nacos">basic</span> info
          </h4>
          {profileDetails.map((field) => (
            <div
              key={field.title}
              className=" flex justify-between items-center  text-lg"
            >
              <span className="font-semibold ">{field.title}</span>
              <span className="text-center">{field.value}</span>
            </div>
          ))}
        </div>
        <div className=" min-h-96 capitalize py-5 space-y-3 px-3 rounded-lg border border-nacos/30 shadow-md ">
          <h4 className="text-center text-xl text-nacos font-semibold border-b pb-2">
            manifesto
          </h4>
          <div className="  flex  justify-center text-justify  leading-loose">
            <div className="max-w-prose space-y-5 normal-case">
              <ReactMarkdown>{manifesto}</ReactMarkdown>
            </div>
          </div>
        </div>
        <div className=" min-h-40 capitalize flex flex-col py-5 space-y-3 px-3 rounded-lg border border-nacos/30 shadow-md ">
          <h4 className="text-center text-xl font-semibold border-b pb-2">
            <span className="text-nacos">contact</span> info
          </h4>
          <div className=" text-gray-800 gap-3 flex flex-col justify-center  flex-1 normal-case">
            <div className="flex gap-3 items-center">
              <Mail size={20} />
              <span>egentinnamdi10@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={20} />
              <span>08157950762</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
