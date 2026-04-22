"use server";
import axios from "axios";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";

export async function handleChargeUpdate(Data: any, id: string, url: string) {
  const formData = new FormData();
  formData.append("oc_id", id);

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
