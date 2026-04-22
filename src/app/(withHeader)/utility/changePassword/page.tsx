"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import { Button } from "@/component/Buttons/Button";
import FormInputText from "@/component/forminputs/FormInputText";
import Model from "@/component/Model";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import Icon from "react-icons-kit";
import { eye, eyeOff } from "react-icons-kit/feather";
import { handleChangePassword } from "@/apiSection/login/LoginApi";
import toast from "react-hot-toast";

const ChangePassSchema = yup.object({
  current_password: yup.string().required("Current Password is required"),
  new_password: yup.string().required("New Password is required"),
  confirm_password: yup.string().when("new_password", {
    is: (new_password: string) => new_password,
    then: (schema) =>
      schema
        .required("Please confirm your login pin")
        .oneOf(
          [yup.ref("new_password")],
          "Confirm login pin must match login pin"
        ),
  }),
});

const ChangePassword = () => {
  const router = useRouter();

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [newPasswordVisible, setNewPasswordVisible] = useState(false);
  const [confrimPasswordVisible, setConfrimPasswordVisible] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "all",
    resolver: yupResolver(ChangePassSchema),
  });

  const handleClose = () => {
    reset();
    router.back();
  };

  const onSubmit = async (data: any) => {
    const formData = new FormData();
    formData.append("old_password", data.current_password);
    formData.append("new_password", data.new_password);

    const response = await handleChangePassword(formData);
    if (response?.status === "success") {
      toast.success(response?.message);
      handleClose();
    } else {
      toast.error(response?.message);
    }
  };

  return (
    <>
      <Model model={true} modeltitle="Change Password">
        <form className="p-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4 relative">
            <label className="block text-font14 font-normal text-left text-[--text-color] mb-1 after:content-['*'] after:absolute after:text-red-500">
              Password
            </label>
            <div className="relative w-full">
              <input
                type={passwordVisible ? "text" : "password"}
                {...register("current_password")}
                placeholder="Enter your password"
                className="w-full border-[--border] placeholder:capitalize placeholder:text-[--placeholder] text-font14 text-[--text-color] font-normal px-3 py-[7px] rounded-md bg-transparent focus:ring-0 focus:outline-none focus:border-[--border]"
              />
              {errors.current_password && (
                <p className="text-red-600 text-xs text-start capitalize mt-1">
                  {errors.current_password.message}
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
              new Password
            </label>
            <div className="relative w-full">
              <input
                type={newPasswordVisible ? "text" : "password"}
                {...register("new_password")}
                placeholder="Enter your password"
                className="w-full border-[--border] placeholder:capitalize placeholder:text-[--placeholder] text-font14 text-[--text-color] font-normal px-3 py-[7px] rounded-md bg-transparent focus:ring-0 focus:outline-none focus:border-[--border]"
              />
              {errors.new_password && (
                <p className="text-red-600 text-xs text-start capitalize mt-1">
                  {errors.new_password.message}
                </p>
              )}

              <span className="flex justify-around items-center">
                <Icon
                  icon={newPasswordVisible ? eye : eyeOff}
                  size={18}
                  className="absolute top-[20%] right-[15px] text-[--green] cursor-pointer"
                  onClick={() => setNewPasswordVisible(!newPasswordVisible)}
                />
              </span>
            </div>
          </div>
          <div className="mb-4 relative">
            <label className="block text-font14 font-normal text-left text-[--text-color] mb-1 after:content-['*'] after:absolute after:text-red-500">
              confirm Password
            </label>
            <div className="relative w-full">
              <input
                type={confrimPasswordVisible ? "text" : "password"}
                {...register("confirm_password")}
                placeholder="Enter your password"
                className="w-full border-[--border] placeholder:capitalize placeholder:text-[--placeholder] text-font14 text-[--text-color] font-normal px-3 py-[7px] rounded-md bg-transparent focus:ring-0 focus:outline-none focus:border-[--border]"
              />
              {errors.confirm_password && (
                <p className="text-red-600 text-xs text-start capitalize mt-1">
                  {errors.confirm_password.message}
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
          <div className="flex justify-between items-center gap-x-3">
            <Button
              handleClear={handleClose}
              clearValue="cancel"
              isSubmitting={isSubmitting}
            />
          </div>
        </form>
      </Model>

      <Maincontent>
        <Breadcurm
          title="change Password"
          mainlink="Utility / "
          thirdlink="change Password"
        />
      </Maincontent>
    </>
  );
};

export default ChangePassword;
