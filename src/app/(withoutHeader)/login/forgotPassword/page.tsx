"use client";
import line from "@/img/line.svg";
import logo from "@/img/logo.svg";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { eyeOff } from "react-icons-kit/feather/eyeOff";
// import { submitActionWithCurrentState } from "@/component/aipcalls/Submit";
import { handleForgotPassword } from "@/apiSection/login/LoginApi";
import { LoginButton } from "@/component/Buttons/LoginButton";
import FormInputText from "@/component/forminputs/FormInputText";
import {
  forgotSchema
} from "@/component/validation/schema/LoginSchema";
import media from "@/img/media.jpg";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

type Inputs = yup.InferType<typeof forgotSchema>;

function ForgotPassword() {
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
    resolver: yupResolver(forgotSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const response = await handleForgotPassword(data);

   

    if (response?.st === true) {
      toast.success(`${response?.msg}`);
      router.push("/login/verifyotp");
    } else if (response?.st === "fail") {
      toast.error(response?.msg);
    } else {
      toast.error(response?.msg);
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
            <div className="w-full max-w-[450px] mx-auto text-center bg-[--bg-white] rounded-lg shadow-me p-5 lg:p-7">
              <h2 className="text-[--text-color] text-font25 font-bold  uppercase mb-2">
                Forgot password
              </h2>
              <p className="text-[--text-color] font-normal text-font14 mb-3">
                Enter your registered email ID, and we will send you a
                confirmation code.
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
                  inputLable="Email ID"
                  inputname="email"
                  inputplaceholder="Enter your email "
                  register={register}
                  errors={errors}
                  mandatory={true}
                />

                <div className="w-full mb-4">
                  <LoginButton btnName="Continue" isSubmitting={isSubmitting} />
                </div>

                <div>
                  <p className="text-font14 text-[--text-color] font-bold text-center">
                    Back to
                    <Link
                      href="/login"
                      className="text-[--green] font-bold ml-1"
                    >
                      Login?
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
          {/* <div className="absolute bottom-0 w-full">
            <p className="text-font14 text-[--text-color] font-normal text-center">
              Copyright @ 2024 TCPL
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
