"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";

/**
 * This module contains server-side functions for handling various data submissions in a Next.js application.
 * - `handleBannerAddModel`: Handles the addition of a banner by sending a POST request to the specified URL with form data.
 * - `handleBannerUpdateModel`: Handles the update of a banner by sending a PUT request to the specified URL with updated data.
 * - `handlePartnerAddModel`: Handles the addition of a partner by sending a POST request to the specified URL with form data.
 * - `handlePartnerUpdateModel`: Handles the update of a partner by sending a PUT request to the specified URL with updated data.
 * - `handleAddYoutube`: Handles the addition of a YouTube video by sending a POST request to the specified URL with form data.
 * - `handleYoutubeUpdateModel`: Handles the update of a YouTube video by sending a PUT request to the specified URL with updated data.
 * - `handleTestimonialsAddModel`: Handles the addition of a testimonial by sending a POST request to the specified URL with form data.
 * - `handleTestimonialsUpdateModel`: Handles the update of a testimonial by sending a PUT request to the specified URL with updated data.
 */

export async function handleBannerAddModel(formData: any, url: string) {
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
    if (error?.response?.data) {
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }

      return { st: false, msg: error?.response?.data?.message };
    }
  }
}

export async function handleBannerUpdateModel(Data: any, url: string) {
  const accessToken = await getToken();
  try {
    let result = await axios.put(ApiBaseUrl + url, Data, {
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

export async function handlePartnerAddModel(formData: any, url: string) {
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
    return { st: false, msg: `${error?.response?.data.message}` };
  }
}

export async function handlePartnerUpdateModel(Data: any, url: string) {
  const accessToken = await getToken();
  try {
    let result = await axios.put(ApiBaseUrl + url, Data, {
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

export async function handleAddYoutube(formData: any, url: string) {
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
    return { st: false, msg: `${error?.response?.data.message}` };
  }
}

export async function handleYoutubeUpdateModel(Data: any, url: string) {
  const accessToken = await getToken();
  try {
    let result = await axios.put(ApiBaseUrl + url, Data, {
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

export async function handleTestimonialsAddModel(formData: any, url: string) {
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
    return { st: false, msg: `${error?.response?.data.message}` };
  }
}

export async function handleTestimonialsUpdateModel(Data: any, url: string) {
  const accessToken = await getToken();
  try {
    let result = await axios.put(ApiBaseUrl + url, Data, {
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
