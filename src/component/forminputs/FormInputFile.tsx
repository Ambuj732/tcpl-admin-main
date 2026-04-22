import React from "react";
import { MdOutlineAttachment } from "react-icons/md";

const FormInputFile = ({
  imageLabel,
  register,
  errors,
  imageName,
  multiple,
  mandatory,
  accept = ".jpg, .jpeg, .png",
}: {
  imageLabel: string;
  register: any;
  imageName: string;
  errors: any;
  multiple?: boolean;
  mandatory: boolean;
  accept?: string;
}) => {
  return (
    <>
      <div className="w-full mb-4 relative">
        <div className="w-full mb-1 text-left">
          <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
            {imageLabel}
          </label>
          {mandatory && <span className="text-red-500">*</span>}
        </div>
        <input
          className="form-control"
          id={imageName}
          type="file"
          {...register(imageName)}
          multiple={multiple}
          max={multiple ? 5 : 1}
          accept={accept}
        />
        <label htmlFor="image_for_web">
          <MdOutlineAttachment className="absolute right-3 top-[38px] text-[--green] text-font18 font-normal" />
        </label>
        {/* {errors.image_for_web && (
          <span className="text-red-600 text-xs">
            {errors.image_for_web.message}
          </span>
        )} */}
        {errors[imageName] && (
          <p className="text-red-600 text-xs capitalize text-start">
            {errors[imageName]?.message}
          </p>
        )}{" "}
      </div>
    </>
  );
};

export default FormInputFile;
