"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";

/**
 * This module handles the SMTP configuration updates for a Next.js application.
 *
 * - `handleSmtp`: Updates the SMTP configuration by sending a PUT request with form data to the specified URL.
 *   If successful, it returns the status and message. In case of an error, it returns the failure status and error message.
 */

// Function to update SMTP configuration
export async function handleSmtp(formData: any, url: string) {
  const accessToken = await getToken();
  try {
    let result = await axios.put(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (result.data.status === "success") {
      return { st: true, msg: result.data.message };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}
