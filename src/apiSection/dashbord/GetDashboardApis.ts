"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios, { AxiosError } from "axios";

export async function getDashboardLogindata() {
  const token = await getToken();
  try {
    const result = await axios.get(ApiBaseUrl + "control_panel/login-logs/", {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.data.status === "success") {
      return { st: true, msg: result.data.message, data: result.data.data };
    } else {
      return { st: false, msg: `${result.data.message}` };
    }
  } catch (error) {
    const errors = error as AxiosError<{
      message?: string;
      detail?: string;
      status?: string;
    }>;
    if (errors?.response?.data)
      if (errors?.response?.data?.status === "fail") {
        return { st: "fail", msg: errors?.response?.data?.message };
      }
    return { st: false, msg: errors?.response?.data?.message };
  }
}
