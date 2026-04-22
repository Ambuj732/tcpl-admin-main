"use server";

import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";
import { cookies } from "next/headers";

export async function handleVerifyBankModel(formData: any, url: string) {
  const accessToken = await getToken();

  try {
    let result = await axios.post(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (result.data) {
      return { st: true, msg: result.data.message, resData: result.data };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}

export const handleApproveReject: any = async (data: any) => {
  const accessToken: any = await getToken();

  try {
    const response: any = await axios.put(
      `${ApiBaseUrl + "control_panel/admin/fund-request/"}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
};

export async function handleBankListAdd(Data: any, url: string) {
  const accessToken = await getToken();
  try {
    let result = await axios.post(ApiBaseUrl + url, Data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return result.data;
  } catch (error: any) {
    return error?.response?.data;
  }
}

export async function handleBankListUpdate(Data: any, url: string) {
  const accessToken = await getToken();
  try {
    let result = await axios.put(ApiBaseUrl + url, Data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return result.data;
  } catch (error: any) {
    return error?.response?.data;
  }
}
