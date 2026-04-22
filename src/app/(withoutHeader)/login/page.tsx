"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import line from "@/img/line.svg";
import Checkboxs from "@/component/inputfield/Checkbox";
import Link from "next/link";
import logo from "@/img/logo.svg";
import { eyeOff, eye } from "react-icons-kit/feather";
import Icon from "react-icons-kit";
import toast from "react-hot-toast";
import { LoginButton } from "@/component/Buttons/LoginButton";
import { useRouter } from "next/navigation";
import FormInputText from "@/component/forminputs/FormInputText";
import { SubmitHandler, useForm, useWatch } from "react-hook-form";
import { loginSchema } from "@/component/validation/schema/LoginSchema";
import { handleLogin } from "@/apiSection/login/LoginApi";
import media from "@/img/media.jpg";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

type Inputs = yup.InferType<typeof loginSchema>;

function Page() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [remember, setRemember] = useState(false);
  const router = useRouter();

  const {
    setValue,
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(loginSchema),
  });

  const username = useWatch({ control, name: "username" });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setValue("username", storedUser);
      setRemember(true);
    }
  }, [setValue]);

  useEffect(() => {
    if (remember) {
      localStorage.setItem("user", username || "");
    } else {
      localStorage.removeItem("user");
    }
  }, [remember, username]);

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const response = await handleLogin(data);
    if (response?.st === true) {
      if (response?.resData?.is_default_change === true) {
        router.push("/login/verifyotp");
      } else {
        localStorage.setItem("user", username || "");
        router.push("/login/passwordChange");
      }
      toast.success(response.msg);
    } else {
      toast.error(response?.msg || "Login failed");
    }
  };

  return (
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
            Let’s get started
          </h2>
          <p className="text-[--text-color] font-normal text-font14 mb-3">
            Login to manage your account
          </p>
          <Image src={line} alt="line" className="max-w-[190px] mx-auto mb-4" />

          <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
            <FormInputText
              inputLable="Username"
              inputname="username"
              inputplaceholder="Enter your Username"
              register={register}
              errors={errors}
              mandatory={true}
            />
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
            <div className="flex justify-between items-center mb-4">
              <Checkboxs
                lbl="Remember me"
                remember={remember}
                setRemember={setRemember}
              />
              <Link
                href="/login/forgotPassword"
                className="text-font14 font-normal text-[--text-color] hover:text-[--green]"
              >
                Forgot Password?
              </Link>
            </div>
            <LoginButton btnName="Login" isSubmitting={isSubmitting} />
          </form>
        </div>
      </div>
    </div>
  );
}

export default Page;
