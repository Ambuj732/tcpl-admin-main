import Select, { components } from "react-select";
import { twMerge } from "tailwind-merge";
import { TiArrowSortedDown } from "react-icons/ti";
import { customStyle, DropdownIndicator } from "../inputfield/SelectStyle";

//-----------------------------------do not remove this comment ---------------------------------------------//
// setFieldValue : for formik initial value                                                                  //
// handleChange: if need to access , specific field value out side of formik                                 //
// handleChangeKey: to pass key dynamically, like i want to save value or id from select                     //
// handleSearching : for searching functionality                                                             //
// default value or Value : should be in label value pari                                                    //
//-----------------------------------do not remove this comment ---------------------------------------------//

type FormSelectProps = {
  label: string;
  options: any;
  placeholder: string;
  handleChange: any;
  errors: any;
  className: string;
  labelClass: string;
  mandatory: boolean;
  value?: any;
  //   name: string;
};

<h1 className="font-bold mb-2">Select Group</h1>;

const SelectLabel = ({ label, labelClass, mandatory, spaceCover }: any) => {
  return label ? (
    <p className={twMerge("text-[14px] ", labelClass)}>
      {label}
      {mandatory && <span className="text-red-500">*</span>}
    </p>
  ) : (
    spaceCover && <span className="h-6 block"></span>
  );
};

const FormSelectHandel: React.FC<FormSelectProps> = ({
  label,
  options,
  placeholder,
  errors,
  handleChange,
  className,
  labelClass,
  mandatory,
  value,
  //   name,
}) => {
  return (
    <div className={twMerge(`w-full relative mb-4 capitalize`, className)}>
      <SelectLabel
        label={label}
        labelClass={labelClass}
        mandatory={mandatory}
      />
      <Select
        components={{ DropdownIndicator }}
        options={options}
        className="mt-[4px]"
        styles={customStyle}
        value={value}
        // name={name}
        placeholder={placeholder || "Select"}
        onChange={handleChange}
        theme={(theme: any) => ({
          ...theme,
          borderRadius: 0,
          colors: {
            ...theme.colors,
            primary: "#032930",
            primary25: "#edf8f5",
            primary50: "#BEDACF",
          },
        })}
      />
      {errors && (
        <p className="text-red-600 text-xs capitalize text-start">{errors}</p>
      )}
    </div>
  );
};

export default FormSelectHandel;
