"use client";
import btnloader from "@/img/tcplBtnLoader.gif";
import Image from "next/image";
import React from "react";

export function SubmitCancelButton({
  handleClose,
  isSubmitting,
}: {
  handleClose: () => void;
  isSubmitting: boolean;
}) {
  return (
    <>
      <button
        type="button"
        className="button w-full"
        onClick={handleClose}
        // disabled={isSubmitting}
      >
        Cancel
      </button>
      <button type="submit" className="button w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <div className="flex justify-center items-center w-full">
            <Image
              src={btnloader}
              alt="btnloader"
              width={0}
              height={0}
              className="w-[20px] h-[21px]"
            />
          </div>
        ) : (
          "Submit"
        )}
      </button>
    </>
  );
}
