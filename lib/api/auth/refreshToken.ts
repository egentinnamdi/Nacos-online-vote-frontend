import { URL } from "@/lib/constants";

// This function gets a new access token and automatically stores it in the http cookies
export async function refreshAccessToken() {
  const response = await fetch(`${URL}/token/refresh-from-cookie/`, {
    method: "POST",
    credentials: "include",
  });

  console.log(response);
  if (!response.ok) {
    throw Error(
      "An error occurred while trying to refresh the access token, please try again"
    );
  }

  const data = await response.json();

  //   return new access token
  return data;
}
