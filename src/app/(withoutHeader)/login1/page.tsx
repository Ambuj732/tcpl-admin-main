"use client";
import Image from "next/image";
import React, { useState } from "react";
import { useFormState } from "react-dom";
import line from "@/img/line.svg";
import logo from "@/img/logo.svg";
import Checkboxs from "@/component/inputfield/Checkbox";
import Link from "next/link";
import { z } from "zod";
import GoogleAuthenticator from "./GoogleAuthenticator";
import { Button } from "@/component/Buttons/Button";
import toast from "react-hot-toast";
// import { submitActionWithCurrentState } from "@/component/aipcalls/Submit";
import { LoginButton } from "@/component/Buttons/LoginButton";

function Login() {
  const [error, setErrors]: any = useState([]);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    if (value.length > 0) {
      setErrors((prevErrors: any) =>
        prevErrors.filter((err: any) => err.for !== name)
      );
    }
  };

  // const [state, formAction] = useFormState(submitActionWithCurrentState, null);
  // if (state?.st === true) {
  //   toast.success(`${state?.msg}`);
  // } else if (state?.st === false) {
  //   toast.error(`${state?.msg}`);
  // }
  // toast.success(`${state?.msg}`);
  return (
    <>
      <div className=" account-logo1 h-screen mx-auto z-[2] fixed top-0 w-full left-0 bottom-0 right-0 bg-[--background]">
        <div className="h-full mx-auto text-center max-w-[480px] w-full px-3 py-4 flex justify-center items-center">
          <div className="w-full">
            <div className="w-full mb-10 text-center flex justify-center">
              <Image src={logo} width={200} height={0} alt="" />
            </div>
            <h1 className="text-font25 leading-[35px] md:text-font40 font-bold text-[--text-color] uppercase md:leading-[50px] mb-2 saira">
              Let’s get started
            </h1>
            <Image
              src={line}
              width={0}
              height={0}
              alt=""
              className="text-center mx-auto"
            />
            <div className="bg-[--bg-white] mt-7 rounded-lg w-full mb-6 p-4 md:p-7 shadow-xl">
              <h3 className="text-font16 font-medium text-[--text-color] mb-5">
                Login to manage your account
              </h3>

              <form>
                <input
                  type="text"
                  placeholder="Enter your email id"
                  name="username"
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  // {...register("username")}
                />
                <div className="mt-1 text-xs text-red-500">
                  {
                    error.find((error: any) => error.for === "username")
                      ?.message
                  }
                </div>
                <input
                  type="text"
                  placeholder="Enter your phone number"
                  name="password"
                  onChange={(e) => {
                    handleChange(e);
                  }}
                />
                <div className="mt-1 text-xs text-red-500">
                  {
                    error.find((error: any) => error.for === "password")
                      ?.message
                  }
                </div>
                <div className="flex justify-between items-center mb-4">
                  <Checkboxs
                    lbl="Remember me"
                    remember={false}
                    setRemember={false}
                  />
                  <Link
                    href="#"
                    className="text-font14 font-normal text-[--text-color] hover:text-[--green]"
                  >
                    Forgot Password
                  </Link>
                </div>
                {/* <LoginButton /> */}
              </form>
            </div>
            <h5 className="text-font15 font-normal text-[--text-color]">
              Copyright @ 2024 TCPL
            </h5>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
