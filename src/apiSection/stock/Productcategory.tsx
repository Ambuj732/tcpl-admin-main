"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";

/**
 * This module contains server-side functions for handling product categories and lists in a Next.js application.
 *
 * - `handleProductCategoryAddModel`: Adds a new product category by sending a POST request with form data to the specified URL.
 *   If successful, it returns the status and message. In case of an error, it returns the failure status and error message.
 *
 * - `handleProductCategoryUpdateModel`: Updates an existing product category by sending a PUT request with form data to the specified URL.
 *   If successful, it returns the status and message. In case of an error, it returns the failure status and error message.
 *
 * - `handleProductListAdd`: Adds a new product to the list by sending a POST request with form data to the specified URL.
 *   If successful, it returns the status and message. In case of an error, it returns the failure status and error message.
 */

// Function to add a new product category
export async function handleProductCategoryAddModel(
  formData: any,
  url: string
) {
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

// Function to update an existing product category
export async function handleProductCategoryUpdateModel(
  formData: any,
  url: string
) {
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

// Function to add a new product to the list
export async function handleProductListAdd(formData: any, url: string) {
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
