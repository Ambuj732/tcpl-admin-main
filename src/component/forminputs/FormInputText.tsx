import React from "react";

const FormInputText = ({
  inputLable,
  inputname,
  inputplaceholder,
  register,
  errors,
  disabled,
  mandatory,
  handleChange,
  value,
}: {
  inputLable: string;
  inputname: string;
  inputplaceholder?: string;
  register: any;
  errors: any;
  disabled?: any;
  mandatory: boolean;
  handleChange?: any;
  value?: any;
}) => {
  return (
    <>
      <div className="w-full mb-4">
        <div className="w-full mb-1 text-left">
          <label
            className={`text-font14 font-normal text-[--text-color] text-left capitalize  relative after:absolute after:text-red-500 ${
              mandatory ? "after:content-['*']" : "after:content-['']"
            }`}
          >
            {inputLable}
          </label>
          {/* {mandatory && <span className="text-red-500">*</span>} */}
        </div>

        <input
          disabled={disabled}
          type="text"
          placeholder={`${inputplaceholder}`}
          value={value}
          onChange={handleChange}
          {...register(inputname)}
          className={`form-control placeholder:capitalize ${
            disabled ? "cursor-not-allowed bg-[--border]" : ""
          }`}
        />

        {errors[inputname] && (
          <p className="text-red-600 text-xs capitalize text-start">
            {errors[inputname]?.message}
          </p>
        )}
      </div>
    </>
  );
};

export default FormInputText;
