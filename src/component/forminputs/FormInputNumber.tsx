import React from "react";

const FormInputNumber = ({
  inputLable,
  inputname,
  inputplaceholder,
  register,
  errors,
  mandatory,
}: {
  inputLable: string;
  inputname: string;
  inputplaceholder?: string;
  register: any;
  errors: any;
  mandatory: boolean;
}) => {
  return (
    <>
      <div className="w-full mb-4">
        <div className="w-full mb-1 text-left">
          <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
            {inputLable}
          </label>
          {mandatory && <span className="text-red-500">*</span>}
        </div>

        <input
          type="number"
          placeholder={inputplaceholder || `enter ${inputLable}`}
          {...register(inputname)}
          className="form-control placeholder:capitalize"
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

export default FormInputNumber;

{
  /*import React from "react";

const FormInputText = ({
  inputLable,
  inputname,
  inputplaceholder,
  register,
  errors,
}: {
  inputLable: string;
  inputname: string;
  inputplaceholder: string;
  register: any;
  errors: any;
}) => {
  return (
    <>
      <div className="w-full mb-4">
        <div className="w-full mb-1 text-left">
          <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
            {inputLable}
          </label>
        </div>

        <input
          type="text"
          placeholder={`${inputplaceholder}`}
          {...register(inputname)}
          className="form-control placeholder:capitalize"
        />

        {errors[inputname] && (
          <p className="text-red-600 text-xs">{errors[inputname]?.message}</p>
        )}
      </div>
    </>
  );
};

export default FormInputText;
*/
}
