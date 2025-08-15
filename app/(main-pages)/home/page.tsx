import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Hourglass } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const time = ["hours", "minutes", "seconds"];
const candidatesCat = [
  "Presidential",
  "Vice Presidential",
  "Games Director I",
  "Games Director II",
  "Social Director I",
  "Social Director II",
  "Software Director I",
  "Software Director II",
  "Welfare Director",
  "Financial Secretary",
  "Treasurer",
  "Secretary",
  "Assistant Secretary",
];
export default function Page() {
  return (
    <>
      <div className="p-3 min-h-screen space-y-3 flex flex-col">
        <div className="flex items-center gap-3">
          <Avatar className="size-16">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div className="h-24 flex flex-col item-center justify-center">
            <span className="font-medium">Nnamdi James</span>
            <span>Voter</span>
          </div>
        </div>
        <div className="bg-nacos rounded-lg h-40 text-white px-3 py-5 flex flex-col gap-3 justify-between item-center">
          <div className="flex  justify-evenly items-center text-lg font-semibold">
            <Hourglass />
            <span>NACOS General Election</span>
          </div>
          <div className="flex justify-around text-4xl font-bold">
            {time.map((item) => (
              <div key={item} className="flex flex-col items-center">
                <span className="text-5xl">00</span>
                <span className="text-lg font-medium capitalize">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-grow flex flex-col gap-5 mt-10 ">
          {candidatesCat.map((item) => (
            <Link href="/position">
              <div key={item} className="border border-nacos px-4 rounded-3xl">
                <h2 className="py-7 text-gray-700 px-2 capitalize font-medium text-xl ">
                  {item} candidates
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
