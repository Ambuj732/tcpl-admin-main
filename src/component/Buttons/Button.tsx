"use client";
import btnloader from "@/img/tcplBtnLoader.gif";
import Image from "next/image";

export function Button({
  handleClear,
  isSubmitting,
  clearValue,
  submitValue,
}: any) {
  return (
    <>
      <button
        type="button"
        className="button w-full"
        onClick={handleClear}
        disabled={isSubmitting}
      >
        {clearValue ? clearValue : "clear"}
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
        ) : submitValue ? (
          submitValue
        ) : (
          "Submit"
        )}
      </button>
    </>
  );
}
