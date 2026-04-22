"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios, { AxiosError } from "axios";

export const handleDashboard = async () => {
  const accessToken = await getToken();

  try {
    const response = await axios.get(
      `${ApiBaseUrl + "control_panel/service/balance/"}`,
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

export const handleRefreshServiceBalance = async ({
  formData,
}: {
  formData: FormData;
}) => {
  const accessToken = await getToken();

  try {
    const response = await axios.post(
      `${ApiBaseUrl + "control_panel/service/balance/"}`,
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

export const handleManuallyCrDr = async ({
  formData,
}: {
  formData: FormData;
}) => {
  const accessToken = await getToken();

  try {
    const response = await axios.post(
      `${ApiBaseUrl + "control_panel/admin/manual-credit-debit/"}`,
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
