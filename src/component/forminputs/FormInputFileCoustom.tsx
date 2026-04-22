import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import { PiUploadFill } from "react-icons/pi";

interface Props<T extends FieldValues> {
  label: string;
  name: Path<T>;
  errors: any;
  register: UseFormRegister<T>;
  mandatory?: boolean;
  disabled?: boolean;
  uppercase?: boolean;
  accept?: string;
}

const FormInputFileCoustom = <T extends FieldValues>({
  label,
  register,
  name,
  errors,
  mandatory = false,
  disabled = false,
  uppercase = false,
  accept,
}: Props<T>) => {
  return (
    <div className="w-full mb-2 relative ">
      <div className="w-full mb-1 text-left">
        <label
          className={`text-font14 font-normal text-[--text-color] text-left capitalize  relative after:absolute after:text-red-500 ${
            mandatory ? "after:content-['*']" : "after:content-['']"
          }`}
        >
          {label}
        </label>{" "}
      </div>

      <input
        className={`form-control !h-[42px] placeholder:capitalize  placeholder:text-font13 ${
          errors[name]?.message
            ? "border !border-err focus:outline-none focus:ring-0"
            : "focus:outline-none focus:border-border focus:ring-0"
        } ${uppercase ? "uppercase" : ""} ${disabled && "cursor-not-allowed"} `}
        id={label}
        type="file"
        {...register(name)}
        accept={accept}
      />

      {/* <label
        htmlFor={label}
        className="absolute right-3 top-[37px] flex  text-fontSize15 capitalize rounded-md bg-darkBlue text-white items-center gap-1 px-1"
      >
        choose file <PiUploadFill className=" font-normal " />
      </label> */}

      {errors[name] && (
        <p className="text-red-600 text-xs capitalize text-start">
          {errors?.name?.message}
        </p>
      )}
    </div>
  );
};

export default FormInputFileCoustom;
