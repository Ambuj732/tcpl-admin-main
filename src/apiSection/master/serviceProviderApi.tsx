"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";

/**
 * This module handles the addition and update of service provider data in a Next.js application.
 *
 * - `handleServiceProviderAdd`: Adds a new service provider by sending a POST request with form data to the specified URL. If successful, it returns the status and message.
 * - `handleServiceProviderUpdate`: Updates an existing service provider by sending a PUT request with form data to the specified URL. If successful, it returns the status and message.
 */

// Function to add a new service provider
export async function handleServiceProviderAdd(formData: any, url: string) {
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

// Function to update an existing service provider
export async function handleServiceProviderUpdate(formData: any, url: string) {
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

export async function handleCredentials(formData: any) {
  const accessToken = await getToken();

  try {
    let result = await axios.post(
      ApiBaseUrl + "control_panel/service/provider/credentials/json/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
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
export async function handleExportApi(url: string, formData: FormData) {
  const accessToken = await getToken();

  try {
    const result = await axios.post(ApiBaseUrl + url, formData, {
      responseType: "blob", // keep this
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    let parsedData: any;

    // ✅ CASE 1: Backend returned JSON as string
    if (typeof result.data === "string") {
      parsedData = JSON.parse(result.data);
    }

    // ✅ CASE 2: Backend returned Blob (JSON inside blob)
    else if (result.data instanceof Blob) {
      const text = await result.data.text();
      parsedData = JSON.parse(text);
    } else {
      throw new Error("Unknown response format");
    }

    return { st: true, data: parsedData };
  } catch (error: any) {
    // ---- HANDLE BLOB ERRORS ----
    if (error?.response?.data instanceof Blob) {
      const errorText = await error.response.data.text();
      return { st: false, msg: errorText || "Export failed" };
    }

    return {
      st: false,
      msg: error?.message || "Something went wrong",
    };
  }
}

// export async function handleExportApi(url: string, body: any) {
//   const accessToken = await getToken();

//   const formData = new FormData();
//   Object.keys(body).forEach((key) => {
//     formData.append(key, body[key]);
//   });

//   try {
//     const result = await axios.post(ApiBaseUrl + url, formData, {
//       responseType: "blob",
//       headers: {
//         Authorization: `Bearer ${accessToken}`,
//       },
//     });
//     const parsed = JSON.parse(result.data);
//     return { st: true, data: parsed };
//   } catch (error: any) {
//     // ---- HANDLE BLOB ERRORS ----
//     if (error?.response?.data instanceof Blob) {
//       const errorText = await error.response.data.text();
//       return { st: false, msg: errorText || "Export failed" };
//     }

//     return {
//       st: false,
//       msg: error?.response?.data?.message || "Something went wrong",
//     };
//   }
// }

export async function handleImportApi(url: string, formData: FormData) {
  try {
    const accessToken = await getToken();

    const result = await axios.post(ApiBaseUrl + url, formData, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "multipart/form-data",
      },
      timeout: 60000, // 60 seconds
    });

    return {
      st: true,
      data: result.data,
      message: result.data?.message || "Imported successfully!",
    };
  } catch (error: any) {
    if (error.code === "ECONNABORTED") {
      return {
        st: false,
        msg: "Request timeout! Please try again.",
        errors: null,
      };
    }

    if (error.message === "Network Error") {
      return {
        st: false,
        msg: "Network error! Check your connection.",
        errors: null,
      };
    }

    const errorMessage =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Import failed!";

    return {
      st: false,
      msg: errorMessage,
      errors: error?.response?.data?.errors || null,
    };
  }
}
