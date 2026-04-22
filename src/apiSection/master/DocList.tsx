"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";

/**
 * This module contains server-side functions for handling document list operations in a Next.js application.
 *
 * - `handleDocListAddModel`: Adds a new document model by sending a POST request with form data to the specified URL. If successful, it returns the status and message.
 * - `handelDocToggel`: Toggles the active state of a document by sending a PUT request with the document ID and status. If successful, it returns the status and message.
 * - `handleDocListUpdateModel`: Updates an existing document model by sending a PUT request with form data to the specified URL. If successful, it returns the status and message.
 */

export async function handleDocListAddModel(formData: any, url: string) {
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
    return { st: false, msg: error?.response?.data?.message };
  }
}

export async function handelDocToggel({ url, id, isdeactive, key }: any) {
  const accessToken = await getToken();
  const formData = new FormData();
  formData.append(`${key}`, id);
  formData.append("is_required", isdeactive);

  try {
    let result = await axios.put(ApiBaseUrl + `${url}`, formData, {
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

export async function handleDocListUpdateModel(formData: any, url: string) {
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
