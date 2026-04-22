import * as yup from "yup";

export const smtpSchema = yup.object().shape({
  smtp_server: yup.string().required("smtp server is required"),
  port: yup.string().required("port is required"),
  encryption_method: yup.string().required("encryption method is required"),
  sender_email: yup.string().required("username is required"),
  password: yup.string().required("password is required"),
});
