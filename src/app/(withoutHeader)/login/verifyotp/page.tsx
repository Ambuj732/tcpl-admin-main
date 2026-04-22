"use client";
import Image from "next/image";
import React from "react";
import line from "@/img/line.svg";
import Link from "next/link";
import logo from "@/img/logo.svg";
import verify from "@/img/verify.jpg";
import { handleOtpCancel } from "@/component/aipcalls/Submit";
import { LoginButton } from "@/component/Buttons/LoginButton";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { otpSchema } from "@/component/validation/schema/LoginSchema";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import { handleOtp } from "@/apiSection/login/LoginApi";
import media from "@/img/media.jpg";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

type Inputs = yup.InferType<typeof otpSchema>;

function Page() {
  const router = useRouter();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(otpSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const response = await handleOtp(data);

    if (response?.st === true) {
      toast.success(`${response?.msg}`);
      router.push("/");
    } else if (response?.st === "fail") {
      toast.error(response?.msg);
    } else {
      toast.error(response?.msg);
    }
  };

  return (
    <div className="w-full flex justify-start items-center h-dvh bg-[--background]">
      <div className="w-full lg:w-[35%] xl:w-[30.33%] relative hidden lg:block h-full">
        <div className="w-full relative h-full">
          <Image
            src={media}
            width={0}
            height={0}
            alt=""
            className="bg-cover h-full w-full"
          />
          {/* <h1 className="text-[--bg-white] text-font40 leading-[50px] mb-6 uppercase font-semibold">
            Banking services at all the Locations across{" "}
            <span className="text-[#3EA089]">India</span>
          </h1>
          <p className="text-[--bg-white] text-font14 font-normal">
            Lorem ipsum dolor sit amet consectetur. Velit nulla nam hac cras sed
            senectus malesuada. Ut egestas sodales molestie id est. In vel lacus
            vestibulum nulla in egestas eget. Egestas quis massa.
          </p> */}
          {/* <div className="absolute bottom-0 left-0 w-full">
            <div className="bg-[--slider-bg] rounded-lg w-full p-5">
              <h4 className="text-font15 font-semibold text-[--text-color] mb-2">
                Services is good
              </h4>
              <p className="text-font14 font-normal text-[--text-color] mb-3">
                Lorem ipsum dolor sit amet consectetur. Id felis et ligula
                aliquet tellus tortor lectus. Risus non ultrices cras dolor
                ullamcorper cum porttitor egestas semper. Neque donec euismod
                elit massa nisl scelerisque eu congue sem. Porttitor at
                pharetra.
              </p>
              <div className="flex justify-start items-center gap-1 mb-3">
                <span className="w-2 h-2 rounded-full bg-[--green]"></span>
                <span className="w-2 h-2 rounded-full bg-[--green]"></span>
                <span className="w-2 h-2 rounded-full bg-[--green]"></span>
              </div>
              <h5 className="text-font15 font-semibold text-[--text-color]">
                Mathieu Diab
              </h5>
            </div>
          </div> */}
        </div>
      </div>

      <div className="w-full xl:w-[69.67%] flex justify-center items-center h-full px-4  xl:py-12 relative">
        <div className="w-full relative h-full py-5 ">
          <div className="flex h-full justify-center items-center">
            <div className="w-full ">
              <div className="max-w-[450px] w-full bg-[--bg-white] rounded-lg  shadow-me py-5 lg:py-9 px-5 lg:px-7 text-center mx-auto">
                <div className="w-full mx-auto text-center flex justify-center mb-4">
                  <Image
                    src={logo}
                    width={0}
                    height={0}
                    alt=""
                    className="max-w-[150px] w-full"
                  />
                </div>
                <h2 className="text-[--text-color] text-font20 font-medium mb-2">
                  Enter the verification code
                </h2>
                <p className="text-[--text-color] font-normal text-font14 leading-[24px] px-2 mb-3">
                  Please enter the 6-digit code from the Google Authenticator
                  app that will be sent to you.
                </p>
                <Image
                  src={line}
                  width={0}
                  height={0}
                  alt=""
                  className="max-w-[190px] mx-auto w-full text-center"
                />
                <div className="w-full md:flex justify-center text-center mt-5 mx-auto mb-5 hidden">
                  <Image src={verify} width={0} height={0} alt="" />
                </div>
                <form className="mt-4" onSubmit={handleSubmit(onSubmit)}>
                  {/* <div className="w-full mb-4">
                    <input
                      type="text"
                      name="otp"
                      placeholder="Enter One-Time Password(OTP)"
                      required
                      maxLength={6}
                      pattern="\d*"
                      onInvalid={(e) =>
                        (e.target as HTMLInputElement).setCustomValidity(
                          "Enter Otp Here"
                        )
                      }
                      onInput={(e) => {
                        (e.target as HTMLInputElement).setCustomValidity("");

                        const value = e.currentTarget.value;
                        e.currentTarget.value = value
                          .replace(/\D/g, "")
                          .slice(0, 6);
                      }}
                      className="border-[--border] text-font14 text-[--text-color] font-normal border px-3 py-[7px] w-full rounded-md bg-transparent focus:ring-0 focus:outline-none focus:border-[--border]"
                    />
                  </div> */}
                  <FormInputNumber
                    inputLable="Enter One-Time Password(OTP)"
                    inputname="otp"
                    inputplaceholder="Enter One-Time Password(OTP)"
                    register={register}
                    errors={errors}
                    mandatory={true}
                  />
                  {/*
                   */}
                  <div className="w-full flex justify-between items-center gap-x-4 mb-3">
                    <button
                      type="button"
                      className="button w-full"
                      onClick={() => handleOtpCancel()}
                    >
                      Cancel
                    </button>
                    <LoginButton isSubmitting={isSubmitting} btnName="" />
                  </div>
                  {/* <div className="w-full">
                    <p className="text-[--text-color] text-font13 font-medium">
                      Change the email address?{" "}
                      <Link href={""} className="text-[--green]">
                        Switch Account
                      </Link>
                    </p>
                  </div> */}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
