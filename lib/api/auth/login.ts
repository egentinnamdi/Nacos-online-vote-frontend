import { URL } from "@/lib/constants";

export async function signIn(params: {
  matricNumber: string;
  password: string;
}) {
  const response = await fetch(`${URL}/token/`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      matric_number: params.matricNumber,
      password: params.password,
    }),
  });
  if (!response.ok) {
    throw Error(
      "Invalid credentials. Please check your matric no and password."
    );
  }

  const data = await response.json();

  // Error if account is not found
  if (data.details) {
    throw Error(data.details);
  }

  if (response) return data;
}
