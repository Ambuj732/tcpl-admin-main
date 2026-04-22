import React from "react";

interface RadioProps {
  inputLabel: string;
  inputName: string;
  options: { label: string; value: string | number }[];
  register: any;
  errors: any;
  mandatory?: boolean;
  disabled?: boolean;
  value?: any;
  onChange?: any;
}

const FormRadio = ({
  inputLabel,
  inputName,
  options,
  register,
  errors,
  mandatory = false,
  disabled = false,
  value,
  onChange,
}: RadioProps) => {
  return (
    <div className="w-full mb-4">
      <div className="w-full mb-1 text-left">
        <label
          className={`text-font14 font-normal text-[--text-color] capitalize relative after:absolute after:text-red-500 ${
            mandatory ? "after:content-['*']" : "after:content-['']"
          }`}
        >
          {inputLabel}
        </label>
      </div>

      <div className="flex items-center gap-6">
        {options.map((opt, i) => (
          <label key={i} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value={opt.value}
              disabled={disabled}
              checked={value === opt.value}
              onChange={onChange}
              {...register(inputName)}
              className="w-[14px] h-[14px] accent-[--green]"
            />
            <span className="text-font14 text-[--text-color] capitalize">
              {opt.label}
            </span>
          </label>
        ))}
      </div>

      {errors[inputName] && (
        <p className="text-red-600 text-xs capitalize text-start mt-1">
          {errors[inputName]?.message}
        </p>
      )}
    </div>
  );
};

export default FormRadio;
