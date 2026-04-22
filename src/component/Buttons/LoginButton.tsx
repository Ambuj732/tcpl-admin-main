"use client";
import { useFormStatus } from "react-dom";
import btnloader from "@/img/tcplBtnLoader.gif";
import Image from "next/image";

export function LoginButton({
  btnName,
  isSubmitting,
}: {
  btnName: string;
  isSubmitting: any;
}) {
  return (
    <>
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
          <>{btnName || "Submit"}</>
        )}
      </button>
    </>
  );
}
