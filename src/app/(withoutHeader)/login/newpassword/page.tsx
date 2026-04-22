"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import line from "@/img/line.svg";
import Link from "next/link";
import logo from "@/img/logo.svg";
import { eyeOff } from "react-icons-kit/feather/eyeOff";
import { eye } from "react-icons-kit/feather/eye";
import Icon from "react-icons-kit";
import { useFormState } from "react-dom";
// import { submitActionWithCurrentState } from "@/component/aipcalls/Submit";
import toast from "react-hot-toast";
import { LoginButton } from "@/component/Buttons/LoginButton";
import { useRouter } from "next/navigation";
import FormInputText from "@/component/forminputs/FormInputText";
import { SubmitHandler, useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { forgotNewPasswordSchema } from "@/component/validation/schema/LoginSchema";
import {
  handleForgotPassword,
  handleLogin,
  handleNewPassword,
} from "@/apiSection/login/LoginApi";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { handleBackToLogin } from "@/component/aipcalls/Submit";
import media from "@/img/media.jpg";
type Inputs = yup.InferType<typeof forgotNewPasswordSchema>;

function NewPassword() {
  const [type, setType] = useState("password");
  const [icon, setIcon] = useState(eyeOff);
  const router = useRouter();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(forgotNewPasswordSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const response = await handleNewPassword(data);

    if (response?.st === true) {
    } else if (response?.st === false) {
      toast.error(`${response?.msg.message}`);
    }

    if (response?.st === true) {
      toast.success(`${response?.msg}`);
      router.push("/login");
    } else if (response?.st === "fail") {
      toast.error(response?.msg );
    } else {
      toast.error(response?.msg );
    }
  };

  // const handleClearCookies = () => {
  //   Cookies.remove("isOtpVerified"); // Clear specific cookie
  //   Cookies.remove("email"); // Clear specific cookie
  //   router.push("/login");
  // };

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
                Create password
              </h2>
              <p className="text-[--text-color] font-normal text-font14 mb-3">
                Create strong and secure passwords to keep your account safe
                online.
              </p>
              <Image
                src={line}
                width={0}
                height={0}
                alt=""
                className="max-w-[190px] mx-auto w-full text-center"
              />
              <form className="mt-4" onSubmit={handleSubmit(onSubmit)}>
                <FormInputText
                  inputLable="password"
                  inputname="new_password"
                  inputplaceholder="Enter your password"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />
                <FormInputText
                  inputLable="confirm password"
                  inputname="confirm_password"
                  inputplaceholder="Enter your confirm password"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />
                <div className="w-full mb-4">
                  <LoginButton btnName="submit" isSubmitting={isSubmitting} />
                </div>

                <div className="text-font14 text-[--text-color] font-bold text-center">
                  Back to
                  <span
                    className="text-[--green] font-bold ml-1"
                    // Clear cookies on click
                    onClick={() => handleBackToLogin()}
                  >
                    Login?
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

export default NewPassword;
