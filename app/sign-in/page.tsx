"use client";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ErrorBoundary } from "next/dist/client/components/error-boundary";
import { toast } from "sonner";

const loginFields = ["matriculation number", "password"];
const loginFormSchema = z.object({
  matriculationNumber: z.string().min(1, "Matriculation number is required"),
  password: z.string().min(1, "Password is required"),
});
export default function Page() {
  const router = useRouter();

  // Login credential state
  const [{ matriculationNumber, password }, setLoginObj] = useState({
    password: "",
    matriculationNumber: "",
  });

  // Retrieve Student
  const login = useQuery(api.student.retrieveStudent, {
    matriculationNumber,
    password,
  });

  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      matriculationNumber: "",
      password: "",
    },
  });
  function onSubmit(values: { matriculationNumber: string; password: string }) {
    console.log("submitted");
    setLoginObj(values);
  }

  // Navigate to Home id Login Object is defined
  useEffect(
    function () {
      if (login?.data) {
        toast.success("Login Successful...");
        setLoginObj({ matriculationNumber: "", password: "" });
        router.push("/");
      }
    },
    [login]
  );
  return (
    <div className="flex min-h-screen   flex-col items-center justify-center gap-5">
      <div className="size-40 grid ">
        <Image
          src="/login.png"
          alt="login image"
          height={500}
          width={500}
          className="size-full object-cover"
        />
      </div>
      <div className="pb-5 text-center space-y-3 text-gray-700">
        <h1 className=" font-bold text-2xl">Welcome to eNACOS Vote</h1>
        <p className="text-xs ">
          The official digital voting platform for NACOS UNN students{" "}
        </p>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className=" flex flex-col px-5 items-center gap-7 w-screen"
        >
          {loginFields.map((item) => (
            <FormField
              key={item}
              control={form.control}
              name={item === "password" ? item : "matriculationNumber"}
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel className="capitalize text-gray-600">
                    {item}
                  </FormLabel>
                  <FormControl>
                    <Input
                      type={item === "password" ? "password" : "text"}
                      {...field}
                      className="h-14 bg-gray-100 border-none"
                      placeholder={`Enter ${item
                        .split(" ")
                        .map((item) => item[0].toUpperCase() + item.slice(1))
                        .join(" ")}`}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <Button type="submit" className="w-full h-14 !text-lg bg-nacos">
            Login
          </Button>
          {/* <Button
            variant="outline"
            className="w-full h-14 !text-lg border border-nacos"
          >
            Reset Password
          </Button> */}
        </form>
      </Form>
    </div>
  );
}
