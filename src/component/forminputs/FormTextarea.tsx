import React from "react";

const FormTextarea = ({
  textAreaLable,
  textAreaname,
  textAreaplaceholder,
  register,
  errors,
  mandatory,
}: {
  textAreaLable: string;
  textAreaname: string;
  textAreaplaceholder: string;
  register: any;
  errors: any;
  mandatory: boolean;
}) => {
  return (
    <>
      {" "}
      <div className="w-full mb-4">
        <div className="w-full mb-1 text-left">
          <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
            {textAreaLable}
          </label>{" "}
          {mandatory && <span className="text-red-500">*</span>}
        </div>
        <textarea
          placeholder={`${textAreaplaceholder}`}
          {...register(textAreaname)}
          className="form-control !mb-0"
        />

        {errors[textAreaname] && (
          <p className="text-red-600 text-xs capitalize text-start">
            {errors[textAreaname]?.message}
          </p>
        )}
      </div>
    </>
  );
};

export default FormTextarea;
