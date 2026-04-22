import React from "react";

interface Props {
  label: string;
  placeholder: string;
  mandatory?: boolean;
  handleChange?: any;
  value?: any;
}

const FormInputHandel = ({
  placeholder,
  label,
  mandatory = false,
  handleChange,
  value,
}: Props) => {
  return (
    <div className="w-full mb-4">
      <div className="w-full mb-1 text-left">
        <p className="text-font14 font-normal text-[--text-color] text-left capitalize">
          {label}
        </p>
      </div>
      <input
        type="number"
        className="form-control placeholder:capitalize"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

export default FormInputHandel;
