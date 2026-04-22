"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { Globalcontext } from "@/global/GlobalContext";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";
import { cookies } from "next/headers";

/**
 * This module contains server-side functions for handling user and admin management in a Next.js application.
 *
 * - `handleAddAdmin`: Handles adding a new admin by sending a POST request with form data to the specified URL. If successful, it returns the status and message.
 * - `handleVerification`: Handles the verification process by sending a POST request with form data to the specified URL. If successful, it returns the status and the verification data.
 */

export async function handleAddAdmin(formData: any, url: string) {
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

export async function handleVerification(formData: any, url: string) {
  const accessToken = await getToken();

  try {
    let result = await axios.post(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (result.data) {
      return { st: true, data: result.data };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}

export async function handleAproveForm(Data: any, url: string) {
  const accessToken = await getToken();

  try {
    let result = await axios.put(ApiBaseUrl + url, Data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (result.data.status === "success") {
      return { st: true, msg: result.data.message, data: result.data.data };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}

export async function handleChangeRate(Data: any, url: string) {
  const accessToken = await getToken();

  try {
    let result = await axios.put(ApiBaseUrl + url, Data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (result.data.status === "success") {
      return { st: true, msg: result.data.message, data: result.data.data };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}

export async function handleSubSrviceChargeRate(Data: any, url: string) {
  const accessToken = await getToken();

  try {
    let result = await axios.put(ApiBaseUrl + url, Data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (result.data.status === "success") {
      return { st: true, msg: result.data.message, data: result.data.data };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}

export async function handleserialNumberExportModel(formData: FormData) {
  const accessToken = await getToken();
  try {
    const result = await axios.post(
      ApiBaseUrl + "control_panel/device-serial-number/",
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

export async function handleApproveBooking(formData: FormData) {
  const accessToken = await getToken();
  try {
    const result = await axios.put(
      ApiBaseUrl + "control_panel/device-order/",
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

export async function handleRejectBooking(formData: FormData) {
  const accessToken = await getToken();
  try {
    const result = await axios.put(
      ApiBaseUrl + "control_panel/device-order/",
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
export async function handleProductListUpdate(formData: FormData) {
  const accessToken = await getToken();

  try {
    const result = await axios.put(
      ApiBaseUrl + "control_panel/device-product/",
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

export async function handleSessionBypassApi(formData: FormData) {
  const accessToken = await getToken();

  try {
    const result = await axios.post(
      ApiBaseUrl + "control_panel/admin/session-bypass-admin/",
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
