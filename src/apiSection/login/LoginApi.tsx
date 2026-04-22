"use server";
import { getToken } from "@/component/aipcalls/Submit";
import { ApiBaseUrl } from "@/lib/Base_url/ApiBaseUrl";
import axios from "axios";
import { cookies } from "next/headers";

/**
 * This module contains server-side functions for handling user login and verification in a Next.js application.
 *
 * - `handleLogin`: Handles the user login process by sending a POST request with form data to the login API. If successful, it sets cookies and returns the status and message.
 * - `handleOtp`: Handles OTP verification by sending a POST request with the OTP code. If successful, it sets cookies and returns the status and message.
 * - `handleForgotPassword`: Initiates the process for resetting a user's password by sending a reset password request to the API. If successful, it sets cookies and returns the status and message.
 * - `handleForgotPasswordOtp`: Verifies the OTP code sent for password reset by sending a POST request with the code. If successful, it sets cookies and returns the status and message.
 * - `handleForgotPasswordReset`: Resends a reset password request by sending the user's email in a POST request.
 * - `handleNewPassword`: Resets the user's password by sending a POST request with the new password and the reset token.
 */

// Handles user login
export async function handleLogin(formData: any) {
  try {
    let result = await axios.post(ApiBaseUrl + "web_portal/login/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    if (result?.data?.status === "success") {
      if (result?.data?.is_default_change === true) {
        const allCookies = cookies().getAll();

        allCookies.forEach((cookie) => {
          cookies().delete(cookie.name);
        });
        cookies().set("loginVerifed", `${true}`);
        cookies().set("accessToken", `${result?.data?.access_token}`);
        return { st: true, msg: result?.data?.message, resData: result?.data };
      } else {
        cookies().set("passwordChange", `${true}`);
        return { st: true, msg: result?.data?.message, resData: result?.data };
      }
    } else {
      return { st: false, msg: "Invalid Username or Password" };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}
// Handles OTP verification
export async function handleOtp(formData: any) {
  try {
    let result = await axios.post(
      ApiBaseUrl + "web_portal/verify-otp/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${cookies().get("accessToken")?.value}`,
        },
      },
    );
    if (result?.data?.status === "success") {
      const oneDayFromNow = new Date(Date.now() + 86400000); // Add 1 day to the current date
      cookies().delete("loginVerifed");
      const allCookies = cookies().getAll();

      allCookies.forEach((cookie) => {
        cookies().delete(cookie.name);
      });
      cookies().set("accessToken", `${result?.data?.access_token}`, {
        expires: oneDayFromNow,
      });
      cookies().set("isUserVerified", `true`, { expires: oneDayFromNow });
      return { st: true, msg: result?.data?.message };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return {
      st: false,
      msg: error?.response?.data?.message || error?.response?.data?.detail,
    };
  }
}

// Handles the forgot password request
export async function handleForgotPassword(formData: any) {
  try {
    let result = await axios.post(
      ApiBaseUrl + "web_portal/request_reset_password/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );

    if (result?.data?.status === "success") {
      cookies().set("email", `${formData.email}`);
      cookies().set("isforgototp", `${true}`);
      return { st: true, msg: result?.data?.message, resData: result?.data };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}

export async function handlePasswordReset(formData: any) {
  try {
    let result = await axios.post(
      ApiBaseUrl + "web_portal/change-password/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );

    if (result?.data?.status === "success") {
      cookies().delete("passwordChange");
      cookies().set("loginVerifed", `${true}`);
      cookies().set("accessToken", `${result?.data?.access_token}`);
      return { st: true, msg: result?.data?.message, resData: result?.data };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}

// Verifies the OTP for the password reset
export async function handleForgotPasswordOtp(data: any) {
  const formData = new FormData();
  formData.append("email", `${cookies().get("email")?.value}`);
  formData.append("code", `${data.code}`);

  try {
    let result = await axios.post(
      ApiBaseUrl + "web_portal/verify_reset_code/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
    if (result?.data?.status === "success") {
      cookies().set("isOtpVerified", `${true}`, {
        expires: new Date(Date.now() + 60000),
      });
      cookies().delete("isforgototp");
      cookies().set("forgotToken", `${result?.data?.token}`, {
        expires: new Date(Date.now() + 60000),
      });
      return { st: true, msg: result?.data?.message, resData: result?.data };
    } else {
      return { st: false, msg: "Invalid Email" };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}

// Resets the password using the new password provided
export async function handleNewPassword(formData: any) {
  try {
    let result = await axios.post(
      ApiBaseUrl + "web_portal/reset_password/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `${cookies().get("forgotToken")?.value}`,
        },
      },
    );
    if (result?.data?.status === "success") {
      cookies().delete("isOtpVerified");
      cookies().delete("email");
      cookies().delete("forgotToken");
      return { st: true, msg: result?.data?.message, resData: result?.data };
    } else {
      return { st: false, msg: "Invalid Email" };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}

// Handles the forgot password request
export async function handleForgotPasswordReset() {
  const formData = new FormData();
  formData.append("email", `${cookies().get("email")?.value}`);

  try {
    let result = await axios.post(
      ApiBaseUrl + "web_portal/request_reset_password/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
    if (result?.data?.status === "success") {
      return { st: true, msg: result?.data?.message, resData: result?.data };
    } else {
      return { st: false, msg: "Invalid Email" };
    }
  } catch (error: any) {
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return { st: false, msg: error?.response?.data?.message };
  }
}

// Handles the forgot password request
export async function handleChangePassword(formData: any) {
  const accessToken = await getToken();
  try {
    let result = await axios.post(
      ApiBaseUrl + "control_panel/change-password/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    return result?.data;
  } catch (error: any) {
    return error?.response?.data;
  }
}
