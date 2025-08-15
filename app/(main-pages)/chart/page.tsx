import { Progress } from "@/components/ui/progress";
import React from "react";

export default function page() {
  return (
    <>
      <div className="  relative  h-[30vh]  gap-2 text-white flex flex-col justify-center items-center rounded-xl p-2 capitalize">
        <div className="absolute  inset-0 bg-cover bg-center z-0  bg-[url('/nacos.png')]"></div>
        <div className="absolute z-10  inset-0 bg-black/60"></div>
        <h2 className="text-3xl z-20 font-semibold ">total votes counted</h2>
        <span className="text-4xl z-20 font-semibold ">13,483,958</span>
      </div>
      <div className="py-5 px-3 space-y-5 ">
        {Array.from({ length: 5 }).map((_, index) => {
          return (
            <div
              key={index}
              className="bg-gray-100  shadow-md border border-nacos/90 capitalize flex flex-col font-semibold text-lg  justify-evenly px-5 min-h-[13vh] rounded-lg"
            >
              <div className="flex  justify-between">
                <span>president</span>
                <span>John Doe</span>
              </div>
              <div className="bg-nacos/80">
                <Progress />
              </div>
              <div className="flex  justify-between">
                <span>Votes: 10,348</span>
                <span>78%</span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
