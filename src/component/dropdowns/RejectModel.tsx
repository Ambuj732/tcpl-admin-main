"use client";
import React, { useState } from "react";
import Image from "next/image";
import alertimg from "@/img/alertimg.jpg";
import FormTextarea from "../forminputs/FormTextarea";

function RejectModel({
  open,
  setOpen,
  onReject,
  errors,
  register,
  getValues,
  reset,
  title = "Reject Request",
  message = "Please provide a reason for rejection",
}: {
  open: boolean;
  setOpen: any;
  onReject: (reason: string) => void;
  errors?: any;
  register?: any;
  getValues?: any;
  title?: string;
  message?: string;
  reset?: any;
}) {
  const [reason, setReason] = useState("");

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

            {/* <textarea
              placeholder="Enter Reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full mt-4 p-2 border rounded-md text-black h-24"
            /> */}

            <FormTextarea
              textAreaLable="Reason"
              textAreaname="reason"
              textAreaplaceholder="Enter Reason"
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
                className="button !px-6 bg-red-500 hover:bg-red-600"
                onClick={() => {
                  const reason = getValues("reason");
                  onReject(reason);
                }}
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RejectModel;
