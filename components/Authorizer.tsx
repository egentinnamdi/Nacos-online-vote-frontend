"use client";
import { refreshAccessToken } from "@/lib/api/auth/refreshToken";
import { useMutation } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect } from "react";

export default function Authorizer({
  children,
}: {
  children: React.ReactNode;
}) {
  // This component is basically responsible for checking if users are logged in and for refreshing access tokens
  // If they are not logged in, they are automatically redirected to /sign-in

  const pathname = usePathname();
  const router = useRouter();
  const { mutate, isPending, isError, isSuccess, isIdle } = useMutation({
    mutationFn: () => refreshAccessToken(),
    onSuccess: (data) => {
      console.log(data);
    },
    onError: (err) => {
      console.log(err);
      router.push("/home");
    },
  });

  useEffect(() => {
    if (pathname === "/sign-in") {
      return;
    }
    const intervalId = setInterval(() => mutate(), 5 * 60 * 1000); // 5 Minutes before refreshing access_token

    return () => clearInterval(intervalId);
  }, [pathname]);
  return <>{children}</>;
}
