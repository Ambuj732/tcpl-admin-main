"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";

/**
 * This module contains server-side functions for handling service group data submissions in a Next.js application.
 *
 * - `handleAddServiceGroup`: Handles adding a new service group by sending a POST request to the specified URL with form data.
 * - `handleUpdateServiceGroup`: Handles updating an existing service group by sending a PUT request to the specified URL with form data.
 */

// Function to handle adding a new service group
export async function handleAddServiceGroup(formData: any, url: string) {
  const accessToken = await getToken();

  try {
    let result = await axios.post(ApiBaseUrl + url, formData, {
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
    return { st: false, msg: `${error?.response?.data.message}` };
  }
}

// Function to handle updating an existing service group
export async function handleUpdateServiceGroup(Data: any, url: string) {
  const accessToken = await getToken();
  try {
    let result = await axios.put(ApiBaseUrl + url, Data, {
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
    return { st: false, msg: `${error?.response?.data.message}` };
  }
}
