import React from "react";

function Textarea({ placeholder, name, label, errors, touched }: any) {
  return (
    <div className="w-full mb-4 relative">
      <div className="w-full mb-1 text-left">
        <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
          {label}
        </label>
      </div>
      <textarea
        rows={3}
        placeholder={placeholder}
        name={name}
        className="border-[--border] text-font14 text-[--text-color] font-normal border px-3 py-[7px] w-full rounded-md bg-transparent focus:ring-0 focus:outline-none focus:border-[--border]"
      ></textarea>
      {errors && touched && (
        <p className="text-font12 font-normal text-[--error] -mt-1 text-start">
          {errors}
        </p>
      )}
    </div>
  );
}

export default Textarea;
