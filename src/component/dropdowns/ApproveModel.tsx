"use client";
import React, { useState } from "react";
import Image from "next/image";
import alertimg from "@/img/alertimg.jpg";
import FormInputText from "../forminputs/FormInputText";

function ApproveModel({
  open,
  setOpen,
  onApprove,
  errors,
  register,
  getValues,
  reset,
  title = "Approve Request",
  message = "Please enter credit limit",
}: {
  open: boolean;
  setOpen: any;
  onApprove: (limit: string) => void;
  title?: string;
  message?: string;
  errors?: any;
  register?: any;
  getValues?: any;
  reset?: any;
}) {
  const [limit, setLimit] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[3] flex justify-center items-center">
      <div className="p-4 w-full max-w-[520px]">
        <div className="bg-[--bg-white] rounded-md shadow">
          <div className="p-6 text-center">
            <Image
              src={alertimg}
              width={0}
              height={0}
              alt=""
              className="mx-auto max-w-[280px] w-full"
            />

            <h5 className="text-[--text-color] font-semibold text-font18 uppercase my-2">
              {title}
            </h5>

            <p className="text-[--text-color] text-font17 capitalize">
              {message}
            </p>

            <FormInputText
              inputLable="Credit Limit"
              inputname="credit_limit"
              inputplaceholder="enter credit limit"
              register={register}
              errors={errors}
              mandatory={true}
            />

            <div className="flex justify-center gap-3 mt-5">
              <button
                type="button"
                className="button !px-6 bg-gray-400 hover:bg-gray-500"
                onClick={() => {
                  setOpen(false);
                  reset();
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className="button !px-6 bg-green-600 hover:bg-green-700"
                onClick={() => {
                  const limit = getValues("credit_limit");
                  onApprove(limit);
                }}
              >
                Approve
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApproveModel;
