"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";

/**
 * This module handles the addition and update of HSN (Harmonized System of Nomenclature) models in a Next.js application.
 *
 * - `handleHsnAddModel`: Adds a new HSN model by sending a POST request with form data to the specified URL. If successful, it returns the status and message.
 * - `handleHsnUpdateModel`: Updates an existing HSN model by sending a PUT request with form data and the HSN ID to the specified URL. If successful, it returns the status and message.
 */

// Function to add a new HSN model
export async function handleHsnAddModel(formData: any, url: string) {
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

// Function to update an existing HSN model
export async function handleHsnUpdateModel(Data: any, id: any, url: string) {
  const formData = new FormData();
  formData.append("hsnsac_id", id);
  for (const key in Data) {
    if (Data[key]) {
      formData.append(key, Data[key]);
    }
  }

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
