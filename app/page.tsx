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
      <div className="p-3 min-h-screen space-y-2 flex flex-col">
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
            <span>Remaining time for the election</span>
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
        <div className="flex-grow space-y-5 pb-10">
          {candidatesCat.map((item) => (
            <div key={item}>
              <h2 className="py-7 text-gray-700 px-2 capitalize font-bold text-2xl">
                {item} candidates
              </h2>
              <div className="flex flex-col gap-5">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="min-h-32 shadow-lg flex  rounded-lg"
                  >
                    <div className="h-full w-2/4 ">
                      <Image
                        src="/candidate.png"
                        alt="Candidate Image"
                        height={500}
                        width={500}
                        className="size-full object-contain"
                      />
                    </div>
                    <div className="p-4 flex flex-col justify-between w-2/4">
                      <h3 className="font-semibold text-lg">Nnamdi Egenti</h3>
                      <p className="text-base text-gray-500">300 Level</p>
                      <Link href={`/profile/Nnamdi Egenti`}>
                        <Button
                          variant="outline"
                          className="w-full  !text-base border border-nacos"
                        >
                          View Profile
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <footer className="bg-gray-100 p-7">
        <div className="container mx-auto text-center flex flex-col items-center gap-2">
          <span className="text-sm  text-gray-500">
            Made with ❤️ by The Office of the Director of Software
          </span>
          <span className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} eNacos Vote. All rights reserved.
          </span>
        </div>
      </footer>
    </>
  );
}
