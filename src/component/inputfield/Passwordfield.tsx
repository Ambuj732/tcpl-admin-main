import { Field } from "formik";
import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa6";
import { FaRegEyeSlash } from "react-icons/fa6";
function Passwordfield({
  label,
  type,
  placeholder,
  name,
  errors,
  touched,
}: any) {
  const [pass, setPass] = useState(false);
  return (
    <div className="w-full mb-4">
      <div className="w-full mb-1 text-left">
        <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
          {label}
        </label>
      </div>
      <div className="flex items-center border-[--border] border w-full  h-[40px] rounded-md">
        <Field
          type={type}
          placeholder={placeholder}
          name={name}
          className=" text-font14 text-[--text-color] font-normal w-full ps-3  bg-transparent focus:ring-0 focus:outline-none border-none"
        />
        <button
          type="button"
          className="w-[40px] h-[40px] flex justify-center items-center outline-none"
          onClick={() => {
            setPass(!pass);
          }}
        >
          {pass ? (
            <FaRegEye className="text-[--border] text-font18 font-semibold" />
          ) : (
            <FaRegEyeSlash className="text-[--border] text-font18 font-semibold" />
          )}
        </button>
      </div>
      {errors && touched && (
        <p className="text-font12 font-normal text-[--error] mt-[3px] text-start">
          {errors}
        </p>
      )}
    </div>
  );
}

export default Passwordfield;
