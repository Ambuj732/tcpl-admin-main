"use server";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";
import { cookies } from "next/headers";
import { RedirectType, redirect } from "next/navigation";
import toast from "react-hot-toast";

export async function handleBackToLogin() {
  const allCookies = cookies().getAll();

  allCookies.forEach((cookie) => {
    cookies().delete(cookie.name);
  });

  redirect("/login", RedirectType.replace);
}

// handleOtpCancel is use for redirect to login clear islogin in cookies
export async function handleOtpCancel() {
  cookies().delete("loginVerifed"); // Remove the cookie
  redirect("/login", RedirectType.replace); // Redirect to login
}

// handleLogout is use for logout clearing everything from cookies
export async function handleLogout() {
  cookies().delete("isUserVerified"); // Remove the cookie
  cookies().delete("accessToken"); // Remove the cookie
  redirect("/login", RedirectType.replace); // Redirect to login
}

// getToken is use for get token from cookies
export async function getToken() {
  const accessToken = await cookies().get("accessToken");
  return accessToken?.value;
}

export const handelDelete = async (id: any, url: string, idKey: string) => {
  const formData = new FormData();
  formData.append(`${idKey}`, id);
  const accessToken = await getToken();
  try {
    let result = await axios.delete(ApiBaseUrl + `${url}`, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
      data: formData,
    });
    if (result?.data?.status === "success") {
      return { st: true, msg: `${result.data.message}` };
    }
  } catch (error: any) {
    if (error?.response?.data?.status === "fail") {
      return { st: "fail", msg: `${error?.response?.data?.message}` };
    }
    // return { st: false, msg: `${error?.response?.data?.message}` };
    return { st: false, msg: error?.response?.data?.message };
  }
};

export async function handleServiceSubmit({ formData, url }: any) {
  const accessToken = await getToken();
  try {
    const result = await axios.post(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (result.data.status === "success") {
      return { st: true, msg: `${result.data.message}` };
    }
  } catch (error: any) {
    console.error("error handleServiceSubmit::: ", error?.response?.data);
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: `${error?.response?.data.message}` };
  }
}

export async function handleUpdateServiceSubmit({ formData, url }: any) {
  const accessToken = await getToken();
  try {
    const result = await axios.put(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (result.data.status === "success") {
      return { st: true, msg: `${result.data.message}` };
    }
  } catch (error: any) {
    console.error("error handleUpdateServiceSubmit::: ", error?.response?.data);
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: `${error?.response?.data.message}` };
  }
}

export async function handelGetAboutUs({ geturl }: { geturl: string }) {
  const accessToken = await getToken();
  try {
    const result = await axios.get(ApiBaseUrl + geturl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (result.data.status === "success") {
      return result.data;
    }
  } catch (error: any) {
    console.error("error handelGetAboutUs::: ", error?.response?.data);
  }
}

export const handelGetAboutUsSUM = async ({ geturl }: { geturl: string }) => {
  const accessToken = await getToken();

  try {
    const response = await axios.get(`${ApiBaseUrl}${geturl}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return response.data;
  } catch (error: any) {
    // ✅ MAINTENANCE HANDLING
    if (
      error?.response?.status === 401 &&
      error?.response?.data?.detail?.toLowerCase().includes("maintenance")
    ) {
      return {
        isMaintenance: true,
        detail: error.response.data.detail,
      };
    }

    // ❌ REAL UNAUTHORIZED
    if (error?.response?.status === 401) {
      return {
        isUnauthorized: true,
      };
    }

    throw error;
  }
};

export async function handelGetRandomstuff() {
  const accessToken = await getToken();
  try {
    const result = await axios.get(ApiBaseUrl + "web_portal/randomstuff/", {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (result.data.status === "success") {
      return result.data;
    }
  } catch (error: any) {
    console.error("error handelGetRandomstuff::: ", error?.response?.data);
  }
}

// handelToggel is use for active and deactive in web section
export async function handelToggel({
  url,
  id,
  isdeactive,
  idKey,
  adminId,
  extrakey,
  extraValue,
}: {
  url: any;
  id: any;
  isdeactive?: any;
  idKey: any;
  adminId?: any;
  extrakey?: string;
  extraValue?: string;
}) {
  const accessToken = await getToken();
  const formData = new FormData();
  formData.append(`${idKey}`, id);
  formData.append("is_deactive", isdeactive);
  if (adminId) {
    formData.append("admin_id", adminId);
  }
  if (extrakey) {
    formData.append(extrakey, `${extraValue}`);
  }

  try {
    let result = await axios.put(ApiBaseUrl + `${url}`, formData, {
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

export async function handelApprove({
  url,
  payload,
}: {
  url: string;
  payload: any;
}) {
  const accessToken = await getToken();

  try {
    let result = await axios.put(ApiBaseUrl + url, payload, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (result.data.status === "success") {
      return { st: true, msg: result.data.message };
    }
  } catch (error: any) {
    if (error?.response?.data?.status === "fail") {
      return { st: "fail", msg: error.response.data.message };
    }
    return { st: false, msg: error?.message || "Something went wrong" };
  }
}

export async function handelReject({
  url,
  payload,
}: {
  url: string;
  payload: any;
}) {
  const accessToken = await getToken();

  try {
    let result = await axios.put(ApiBaseUrl + url, payload, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (result.data.status === "success") {
      return { st: true, msg: result.data.message };
    }
  } catch (error: any) {
    if (error?.response?.data?.status === "fail") {
      return { st: "fail", msg: error.response.data.message };
    }
    return { st: false, msg: error?.message || "Something went wrong" };
  }
}
