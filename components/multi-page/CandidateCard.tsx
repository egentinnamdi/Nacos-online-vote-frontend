import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";

export default function CandidateCard() {
  return (
    <div className="min-h-32 shadow-lg flex  rounded-lg">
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
        <Link href={`/candidate/Nnamdi Egenti`}>
          <Button
            variant="outline"
            className="w-full  !text-base border border-nacos"
          >
            View Profile
          </Button>
        </Link>
      </div>
    </div>
  );
}
