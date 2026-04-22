"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";

/**
 * This module contains server-side functions for handling various data submissions in a Next.js application.
 *
 * - `handleAboutUsSubmit`: Handles updating the "About Us" section by sending a PUT request to the specified URL with form data.
 * - `handleRandomstuffSubmit`: Handles submitting random data by sending a PUT request to the specified URL with form data.
 */

// Function to handle updating the "About Us" section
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
    return { st: false, msg: `${error?.response?.data.message}` };
  }
}

// Function to handle submitting random data
export async function handleRandomstuffSubmit(formData: any, url: string) {
  const accessToken = await getToken();
  try {
    const result = await axios.put(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (result.data.status === "success") {
      return { st: true, msg: "service added successfully" };
    }
  } catch (error: any) {
    console.error("error handleRandomstuffSubmit::: ", error?.response?.data);
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: `${error?.response?.data.message}` };
  }
}
