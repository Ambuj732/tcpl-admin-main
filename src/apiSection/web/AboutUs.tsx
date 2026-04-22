"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";

/**
 * This module contains a server-side function for handling form submissions related to the "About Us" section in a Next.js application.
 *
 * - `handleAboutUsSubmit`: Submits form data related to the "About Us" section by sending a PUT request to the specified URL.
 *   If successful, it returns the status and message from the server. In case of an error, it returns the failure status and error message.
 */

// Function to submit form data related to the "About Us" section
export async function handleAboutUsSubmit(formData: any, url: string) {
  const accessToken = await getToken();
  try {
    const result = await axios.put(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (result.data.status === "success") {
      return { st: true, msg: result.data.message };
    }
  } catch (error: any) {
    console.error("error ::: ", error?.response?.data);
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}
