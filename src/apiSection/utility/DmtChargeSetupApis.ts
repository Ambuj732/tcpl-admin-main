"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios, { AxiosError } from "axios";

export const DmtChargeSetupGet = async () => {
  const accessToken = await getToken();

  try {
    const response = await axios.get(
      `${ApiBaseUrl + "control_panel/dmt/charge/setup/"}`,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
};

export const DmtChargeSetupGetUpdate = async (formData: any) => {
  const accessToken = await getToken();

  try {
    const response = await axios.put(
      `${ApiBaseUrl + "control_panel/dmt/charge/setup/"}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
};
