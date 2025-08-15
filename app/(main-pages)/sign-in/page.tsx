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
import { useMutation } from "@tanstack/react-query";
import { signIn } from "@/lib/api/auth/login";

const loginFields = ["matriculation number", "password"];
const loginFormSchema = z.object({
  matriculationNumber: z
    .string()
    .min(1, "Matriculation number length is too short")
    .refine((val) => /^\d{4}\/\d{6}$/.test(val), {
      message:
        "Invalid matriculation number format, must be of the form 2021/123456",
    }),
  password: z.string().min(1, "Password is required"),
});
export default function Page() {
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: (loginObj: { matricNumber: string; password: string }) =>
      signIn(loginObj),
    onSuccess: (data) => {
      console.log(data);
      // Return Access token and refresh token
      toast.success("Login Successful...");
      setLoginObj({ matriculationNumber: "", password: "" });
      router.push("/home");
    },
    onError: (err) => {
      console.log(err);
      toast.error(err.message, { className: "text-center" });
    },
  });

  // Login credential state
  const [{ matriculationNumber, password }, setLoginObj] = useState({
    password: "",
    matriculationNumber: "",
  });

  // Retrieve Student
  // const login = useQuery(api.student.retrieveStudent, {
  //   matriculationNumber,
  //   password,
  // });

  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      matriculationNumber: "",
      password: "",
    },
  });
  function onSubmit(values: { matriculationNumber: string; password: string }) {
    // Hand over to react query to handle login by calling mutate()
    const { matriculationNumber, password } = values;
    mutate({ matricNumber: matriculationNumber, password });
  }

  // Navigate to Home id Login Object is defined
  // useEffect(
  //   function () {
  //     if (login?.data) {
  //       toast.success("Login Successful...");
  //       setLoginObj({ matriculationNumber: "", password: "" });
  //       router.push("/");
  //     }
  //   },
  //   [login]
  // );
  return (
    <div className="flex min-h-screen  flex-col items-center justify-center gap-5">
      <div className="size-40 grid ">
        <Image
          src="/login.png"
          alt="login image"
          height={500}
          width={500}
          className="size-full object-cover"
        />
      </div>
      <div className="pb-5 flex flex-col items-center space-y-4 mt-2 text-gray-700">
        <h1 className=" font-bold text-3xl">NACOS E-Voting System</h1>
        <p className="text- w-3/4 text-center ">
          The official digital voting platform for NACOS UNN students{" "}
        </p>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className=" flex flex-col px-5 items-center gap-7 w-full"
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
          <Button
            disabled={isPending}
            type="submit"
            className="w-full h-14 !text-lg bg-nacos"
          >
            {isPending ? "Logging In..." : "Login"}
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
