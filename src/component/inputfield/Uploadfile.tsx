import React from "react";
import { MdOutlineAttachment } from "react-icons/md";

function Uploadfile({ label, errors, touched }: any) {
  return (
    <div className="w-full mb-4 relative">
      <div className="w-full mb-1 text-left">
        <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
          {label}
        </label>
      </div>
      <input
        className="border-[--border] text-font14 text-[--text-color] font-normal border px-3 py-[8px] w-full rounded-md bg-transparent focus:ring-0 focus:outline-none focus:border-[--border] relative"
        id="fileInput"
        type="file"
        multiple
      />
      <label htmlFor="fileInput">
        <MdOutlineAttachment className="absolute right-3 top-[38px] text-[--green] text-font18 font-normal" />
      </label>
      {errors && touched && (
        <p className="text-font12 font-normal text-[--error] mt-[3px] text-start">
          {errors}
        </p>
      )}
    </div>
  );
}

export default Uploadfile;
