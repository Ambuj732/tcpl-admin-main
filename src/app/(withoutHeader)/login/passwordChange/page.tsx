"use client";
import line from "@/img/line.svg";
import logo from "@/img/logo.svg";
import media from "@/img/media.jpg";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
// import { submitActionWithCurrentState } from "@/component/aipcalls/Submit";
import {
  handleForgotPassword,
  handlePasswordReset,
} from "@/apiSection/login/LoginApi";
import { LoginButton } from "@/component/Buttons/LoginButton";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Icon from "react-icons-kit";
import { eye, eyeOff } from "react-icons-kit/feather";
import * as yup from "yup";
import { handleBackToLogin } from "@/component/aipcalls/Submit";

const passwordSchema = yup.object({
  password: yup.string().required("Password is required"),
  confirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("password"), ""], "Passwords must match"),
});

type Inputs = yup.InferType<typeof passwordSchema>;

const PasswordChange = () => {
  const router = useRouter();

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confrimPasswordVisible, setConfrimPasswordVisible] = useState(false);

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(passwordSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const formData = new FormData();
    formData.append("username", localStorage.getItem("user") || "");
    formData.append("new_password", `${data.password}`);

    const response = await handlePasswordReset(formData);
    if (response?.st === true) {
      toast.success(response.msg);
      router.push("/login/verifyotp");
    } else {
      toast.error(response?.msg || "Login failed");
    }
  };

  return (
    <>
      <div className="w-full flex justify-start items-center h-dvh bg-[--background]">
        <div className="w-full lg:w-[35%] xl:w-[30.33%] hidden lg:block h-full relative">
          <Image src={media} alt="" layout="fill" className="object-cover" />
        </div>

        <div className="w-full lg:w-[65%] xl:w-[69.67%] flex justify-center items-center h-full px-4 py-5 xl:py-12">
          <div className="w-full max-w-[450px] mx-auto text-center bg-[--bg-white] rounded-lg shadow-me p-5 lg:p-7">
            <Image
              src={logo}
              alt="Logo"
              width={230}
              height={0}
              className="mx-auto mb-7"
            />
            <h2 className="text-[--text-color] text-font25 font-bold uppercase mb-2">
              Reset Password
            </h2>
            <p className="text-[--text-color] font-normal text-font14 mb-3">
              Reset your password
            </p>
            <Image
              src={line}
              alt="line"
              className="max-w-[190px] mx-auto mb-4"
            />

            <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
              <div className="mb-4 relative">
                <label className="block text-font14 font-normal text-left text-[--text-color] mb-1 after:content-['*'] after:absolute after:text-red-500">
                  Password
                </label>
                <div className="relative w-full">
                  <input
                    type={passwordVisible ? "text" : "password"}
                    {...register("password")}
                    placeholder="Enter your password"
                    className="w-full border-[--border] placeholder:capitalize placeholder:text-[--placeholder] text-font14 text-[--text-color] font-normal px-3 py-[7px] rounded-md bg-transparent focus:ring-0 focus:outline-none focus:border-[--border]"
                  />
                  {errors.password && (
                    <p className="text-red-600 text-xs text-start capitalize mt-1">
                      {errors.password.message}
                    </p>
                  )}

                  <span className="flex justify-around items-center">
                    <Icon
                      icon={passwordVisible ? eye : eyeOff}
                      size={18}
                      className="absolute top-[20%] right-[15px] text-[--green] cursor-pointer"
                      onClick={() => setPasswordVisible(!passwordVisible)}
                    />
                  </span>
                </div>
              </div>
              <div className="mb-4 relative">
                <label className="block text-font14 font-normal text-left text-[--text-color] mb-1 after:content-['*'] after:absolute after:text-red-500">
                  Confirm Password
                </label>
                <div className="relative w-full">
                  <input
                    type={confrimPasswordVisible ? "text" : "password"}
                    {...register("confirmPassword")}
                    placeholder="Enter your password"
                    className="w-full border-[--border] placeholder:capitalize placeholder:text-[--placeholder] text-font14 text-[--text-color] font-normal px-3 py-[7px] rounded-md bg-transparent focus:ring-0 focus:outline-none focus:border-[--border]"
                  />
                  {errors.confirmPassword && (
                    <p className="text-red-600 text-xs text-start capitalize mt-1">
                      {errors.confirmPassword.message}
                    </p>
                  )}

                  <span className="flex justify-around items-center">
                    <Icon
                      icon={confrimPasswordVisible ? eye : eyeOff}
                      size={18}
                      className="absolute top-[20%] right-[15px] text-[--green] cursor-pointer"
                      onClick={() =>
                        setConfrimPasswordVisible(!confrimPasswordVisible)
                      }
                    />
                  </span>
                </div>
              </div>
              <div className="w-full mb-4">
                <LoginButton btnName="Continue" isSubmitting={isSubmitting} />
              </div>
              <div className="w-full flex justify-center items-center">
                <p className="text-font14 text-[--text-color] font-bold text-center cursor-pointer flex items-center">
                  Back to
                  <div
                    className="text-[--green] font-bold ml-1"
                    onClick={() => {
                      handleBackToLogin();
                      router.push("/login");
                    }}
                  >
                    Login?
                  </div>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default PasswordChange;
