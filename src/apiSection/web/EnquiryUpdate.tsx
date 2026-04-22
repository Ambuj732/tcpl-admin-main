"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";

/**
 * This module contains a server-side function for handling contact form submissions in a Next.js application.
 *
 * - `handleUpdateContactSubmit`: Submits form data related to contact inquiries by sending a PUT request to the specified URL.
 *   If successful, it returns the status and message from the server. In case of an error, it returns the failure status and error message.
 */

// Function to submit contact form data
export async function handleUpdateContactSubmit(formData: any) {
  const accessToken = await getToken();
  try {
    const result = await axios.put(
      ApiBaseUrl + "web_portal/contact_enquiry/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    if (result.data.status === "success") {
      return { st: true, msg: `${result.data.message}` };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: `${error?.response?.data.message}` };
      }
    return { st: false, msg: `${error?.response?.data.message}` };
  }
}
