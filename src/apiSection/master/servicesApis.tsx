"use server";

import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";

/**
 * This module handles the addition and update of services data in a Next.js application.
 *
 * - `handleServicesAddModel`: Adds a new service by sending a POST request with form data to the specified URL. If successful, it returns the status and message.
 * - `handleServicesUpdateModel`: Updates an existing service by sending a PUT request with form data to the specified URL. If successful, it returns the status and message.
 */

// Function to add a new service
export async function handleServicesAddModel(formData: any, url: string) {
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

// Function to update an existing service
export async function handleServicesUpdateModel(
  Data: any,
  id: any,
  url: string
) {
  const formData = new FormData();
  formData.append("service_id", id);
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
    return { st: false, msg: `${error?.response?.data.message}` };
  }
}

export async function handlePriorityModel(formData: FormData) {
  const accessToken = await getToken();
  try {
    const result = await axios.post(
      ApiBaseUrl + "control_panel/service/priority/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    if (result.data.status === "success") {
      return result.data;
    }
  } catch (error: any) {
    return error?.response?.data;
  }
}

export async function handleUpdatePriorityModel(formData: FormData) {
  const accessToken = await getToken();
  try {
    const result = await axios.put(
      ApiBaseUrl + "control_panel/service/priority/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    if (result.data.status === "success") {
      return result.data;
    }
  } catch (error: any) {
    return error?.response?.data;
  }
}
