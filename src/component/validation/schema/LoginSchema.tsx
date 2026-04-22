import { z } from "zod";
import * as yup from "yup";

// Login Schema
export const loginSchema = yup.object().shape({
  username: yup.string().required("please enter Username"),
  password: yup.string().required("please enter Password"),
});

// OTP Schema
export const otpSchema = yup.object().shape({
  otp: yup
    .string()
    .required("please enter otp")
    .matches(/^\d{6}$/, "OTP must be a 6-digit number"),
});

// Forgot Password
export const forgotSchema = yup.object({
  email: yup
    .string()
    .required("Email is required")
    .email("Invalid email address")
    .matches(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Invalid email address"),
});

export const forgotOtpSchema = yup.object().shape({
  code: yup
    .string()
    .required("please enter otp")
    .matches(/^\d{6}$/, "OTP must be a 6-digit number"),
});

export const forgotNewPasswordSchema = yup.object({
  new_password: yup.string().required("New password is required"),
  confirm_password: yup
    .string()
    .required("Confirm new password is required")
    .oneOf(
      [yup.ref("new_password")],
      "confirm new password must match new password"
    ),
});
