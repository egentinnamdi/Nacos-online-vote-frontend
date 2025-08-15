import Image from "next/image";
import React from "react";

export default function Ballot() {
  return (
    <div className="min-h-[90vh] flex justify-center items-center">
      <div className="w-3/5">
        <Image
          src="/ballot-empty.png"
          alt="ballot-empty"
          width={500}
          height={500}
          className="size-full"
        />
        <p className="text-center text-nacos font-medium text-xl">
          No candidate selected yet
        </p>
      </div>
    </div>
  );
}
