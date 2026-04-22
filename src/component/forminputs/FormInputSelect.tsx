import React, { useEffect } from "react";
import TableSelect from "../inputfield/TableSelect";
import { Controller, useFormContext } from "react-hook-form";
import { findLabel } from "@/lib/findlabel/findLabel";

const FormInputSelect = ({
  options,
  name,
  setSelectSearchValue,
  selectLabel,
  errors,
  control,
  updateId,
  setValue,
  mandatory,
  disabled,
  value,
  onChange,
}: {
  options: any;
  name: string;
  setSelectSearchValue: any;
  selectLabel: string;
  errors: any;
  control: any;
  updateId?: any;
  setValue?: any;
  mandatory: boolean;
  disabled?: boolean;
  value?: any;
  onChange?: any;
}) => {
  // const { setValue } = useFormContext();
  useEffect(() => {
    if (updateId > 0) {
      const initialValue = {
        label: findLabel(options, updateId),
        value: updateId,
      };
      setValue(name, initialValue.value);
    }
  }, [options]);
  return (
    <div className="w-full mb-4">
      <div className="w-full mb-1 text-left">
        <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
          {selectLabel}
        </label>{" "}
        {mandatory && <span className="text-red-500">*</span>}
      </div>
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const selectedOption = options?.find(
            (option: any) => option.value === field.value
          );

          return (
            <TableSelect
              {...field}
              options={options}
              value={selectedOption || value || null}
              setSelectSearchValue={setSelectSearchValue}
              onChange={(selected: any) => {
                field.onChange(selected.value);

                if (setValue && selected?.account_id) {
                  setValue("account_id", selected.account_id);
                }

                if (onChange) {
                  onChange(selected);
                }
              }}
              // onChange={(selected: any) => {
              //   field.onChange(selected.value);
              // }}
              disabled={disabled}
            />
          );
        }}
      />
      {errors[name] && (
        <p className="text-red-600 text-xs capitalize text-start">
          {errors[name]?.message}
        </p>
      )}
    </div>
  );
};

export default FormInputSelect;

// import React from "react";
// import TableSelect from "../inputfield/TableSelect";
// import { Controller } from "react-hook-form";
// import { findLabel } from "@/lib/findlabel/findLabel";

// const FormInputSelect = ({
//   options,
//   name,
//   setSelectSearchValue,
//   selectLabel,
//   errors,
//   control,
//   updateId,
// }: {
//   options: any;
//   name: string;
//   setSelectSearchValue: any;
//   selectLabel: string;
//   errors: any;
//   control: any;
//   updateId?: any;
// }) => {
//   return (
//     <>
//       {" "}
//       <div className="w-full mb-4">
//         <div className="w-full mb-1 text-left">
//           <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
//             {selectLabel}
//           </label>
//         </div>
//         {/* <TableSelect
//           options={options}
//           name={`${name}`}
//           setSelectSearchValue={setSelectSearchValue} */}
//         <Controller
//           name={name}
//           control={control}
//           render={({ field }) => (
//             <TableSelect
//               {...field}
//               options={options}
//               value={
//                 updateId > 0
//                   ? {
//                       label: findLabel(options, updateId),
//                       value: updateId,
//                     }
//                   : options.find((option: any) => {
//                       option.value === field.value;
//                     })
//               }
//               // value={options.find(
//               //   (option: any) => option.value === field.value
//               // )} // {field.value}
//               setSelectSearchValue={setSelectSearchValue}
//               onChange={(value: any) => field.onChange(value.value)}
//             />
//           )}
//         />

//         {errors[name] && (
//           <p className="text-red-600 text-xs capitalize">
//             {errors[name]?.message}
//           </p>
//         )}
//       </div>
//     </>
//   );
// };

// export default FormInputSelect;
