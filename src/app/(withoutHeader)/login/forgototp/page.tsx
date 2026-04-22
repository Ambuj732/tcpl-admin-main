"use client";
import Image from "next/image";
import React, { useState } from "react";
import line from "@/img/line.svg";
import Link from "next/link";
import logo from "@/img/logo.svg";
import { eyeOff } from "react-icons-kit/feather/eyeOff";
import { LoginButton } from "@/component/Buttons/LoginButton";
import { useRouter } from "next/navigation";
import FormInputText from "@/component/forminputs/FormInputText";
import { SubmitHandler, useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { forgotOtpSchema } from "@/component/validation/schema/LoginSchema";
import media from "@/img/media.jpg";
import {
  handleForgotPasswordOtp,
  handleForgotPasswordReset,
} from "@/apiSection/login/LoginApi";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import { handleBackToLogin } from "@/component/aipcalls/Submit";

type Inputs = yup.InferType<typeof forgotOtpSchema>;

function ForgotPasswordOtp() {
  const router = useRouter();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(forgotOtpSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const response = await handleForgotPasswordOtp(data);

    if (response?.st === true) {
      toast.success(`${response?.msg}`);
      router.push("/login/newpassword");
    } else if (response?.st === "fail") {
      toast.error(response?.msg);
    } else {
      toast.error(response?.msg);
    }
  };

  // const handleClearCookies = () => {
  //   Cookies.remove("isforgototp"); // Clear specific cookie
  //   router.push("/login");
  // };

  const handleResetCode = async () => {
    const res = await handleForgotPasswordReset();
    if (res?.st === true) {
      toast.success(`${res?.msg}`);
    }
  };

  return (
    <div className="w-full flex justify-start items-center h-dvh bg-[--background]">
      <div className="w-full lg:w-[35%] xl:w-[30.33%] hidden lg:block h-full relative">
        <Image src={media} alt="" layout="fill" className="object-cover" />
      </div>

      <div className="w-full lg:w-[65%] xl:w-[69.67%] flex justify-center items-center h-full px-4 py-5 xl:py-12">
        <div className="flex h-full justify-center items-center">
          <div className="w-full">
            <div className="w-full mx-auto text-center flex justify-center mb-7">
              <Image
                src={logo}
                width={0}
                height={0}
                alt=""
                className="max-w-[230px] w-full"
              />
            </div>
            <div className="max-w-[450px] w-full bg-[--bg-white] rounded-lg mb-4 shadow-me p-5 lg:p-7 text-center mx-auto">
              <h2 className="text-[--text-color] text-font25 font-bold  uppercase mb-2">
                Get Your Code
              </h2>
              <p className="text-[--text-color] font-normal text-font14 mb-3">
                Please enter the 6-digit code that will be sent to your
                registered email address. Your password will be sent via email.
              </p>
              <Image
                src={line}
                width={0}
                height={0}
                alt=""
                className="max-w-[190px] mx-auto w-full text-center"
              />
              <form className="mt-4" onSubmit={handleSubmit(onSubmit)}>
                <FormInputNumber
                  inputLable="Enter otp"
                  inputname="code"
                  inputplaceholder="Enter otp here "
                  register={register}
                  errors={errors}
                  mandatory={true}
                />

                <div className="text-font14 text-[--text-color] font-semibold text-center mb-4">
                  If you don&apos;t receive the code!
                  <button
                    type="button"
                    disabled={isSubmitting}
                    className="text-[--green] font-bold ml-1  cursor-pointer"
                    onClick={handleResetCode}
                  >
                    Resend
                  </button>
                </div>

                <div className="w-full mb-4">
                  <LoginButton btnName="submit" isSubmitting={isSubmitting} />
                </div>

                <div className="text-font14 text-[--text-color] font-semibold text-center">
                  Back to
                  <span
                    className="text-[--green] font-bold ml-1"
                    // Clear cookies on click
                    onClick={() => handleBackToLogin()}
                  >
                    <span>Login?</span>
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
        {/* <div className="absolute bottom-0 w-full">
            <p className="text-font14 text-[--text-color] font-normal text-center">
              Copyright @ 2024 TCPL
            </p>
          </div> */}
      </div>
    </div>
  );
}

export default ForgotPasswordOtp;
