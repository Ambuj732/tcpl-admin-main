"use server";
import axios, { AxiosError } from "axios";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import { getToken } from "@/component/aipcalls/Submit";

export const handleGlobalBankModel = async (data: FormData) => {
  const accessToken = await getToken();

  try {
    const response = await axios.post(
      `${ApiBaseUrl + "control_panel/global-bank/bank/"}`,
      data,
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

export const handleGlobalBankUpdateModel = async (data: FormData) => {
  const accessToken = await getToken();

  try {
    const response = await axios.put(
      `${ApiBaseUrl + "control_panel/global-bank/bank/"}`,
      data,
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

export const handleGlobalBankRefresh = async () => {
  const accessToken = await getToken();

  try {
    const response = await axios.get(
      `${ApiBaseUrl + "control_panel/global-bank/bank/"}`,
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
