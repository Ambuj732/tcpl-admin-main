import React from "react";
import TableSelectMulti from "../inputfield/TableSelectMulti";
import { Controller } from "react-hook-form";

const FormInputSelectMulti = ({
  options,
  name,
  setSelectSearchValue,
  selectLabel,
  errors,
  control,
  mandatory,
  disabled,
  isMulti,
  onChange,
  value,
}: {
  options: any[];
  name: string;
  setSelectSearchValue: any;
  selectLabel: string;
  errors: any;
  control: any;
  mandatory: boolean;
  disabled?: boolean;
  isMulti?: boolean;
  value?: any;
  onChange?: (selected: { label: string; value: any }[]) => void;
}) => {
  return (
    <div className="w-full mb-4">
      <div className="w-full mb-1 text-left">
        <label className="text-font14 font-normal text-[--text-color] capitalize">
          {selectLabel}
        </label>{" "}
        {mandatory && <span className="text-red-500">*</span>}
      </div>

      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const currentValues = field.value || [];
          const selectedOption = isMulti
            ? options.filter((opt) => currentValues.includes(opt.value))
            : options.find((opt) => opt.value === field.value) || null;

          return (
            <TableSelectMulti
              key={JSON.stringify(field.value)} // ensures re-render when cleared
              options={options}
              value={value || selectedOption || null}
              setSelectSearchValue={setSelectSearchValue}
              onChange={(selected: any) => {
                if (isMulti) {
                  field.onChange(selected ? selected : []);
                } else {
                  field.onChange(selected?.value || "");
                }
                onChange?.(selected); // external callback (labels, etc.)
              }}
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

export default FormInputSelectMulti;

// import React, { useEffect } from "react";
// import TableSelect from "../inputfield/TableSelect";
// import { Controller, useFormContext } from "react-hook-form";
// import { findLabel } from "@/lib/findlabel/findLabel";
// import TableSelectMulti from "../inputfield/TableSelectMulti";

// const FormInputSelectMulti = ({
//   options,
//   name,
//   setSelectSearchValue,
//   selectLabel,
//   errors,
//   control,
//   updateId,
//   setValue,
//   mandatory,
//   disabled,
//   value,
//   isMulti,
// }: {
//   options: any;
//   name: string;
//   setSelectSearchValue: any;
//   selectLabel: string;
//   errors: any;
//   control: any;
//   updateId?: any;
//   setValue?: any;
//   mandatory: boolean;
//   disabled?: boolean;
//   value?: any;
//   isMulti?: boolean;
// }) => {
//   // const { setValue } = useFormContext();
//   // useEffect(() => {
//   //   if (updateId > 0) {
//   //     const initialValue = {
//   //       label: findLabel(options, updateId),
//   //       value: updateId,
//   //     };
//   //     setValue(name, initialValue.value);
//   //   }
//   // }, [options]);
//   return (
//     <div className="w-full mb-4">
//       <div className="w-full mb-1 text-left">
//         <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
//           {selectLabel}
//         </label>{" "}
//         {mandatory && <span className="text-red-500">*</span>}
//       </div>
//       <Controller
//         name={name}
//         control={control}
//         render={({ field }) => {
//           let selectedOption;

//           console.log("field.value::: ", field.value);
//           if (isMulti) {
//             // For multi-select, keep array of options
//             const currentValues = (field.value as string[] | undefined) || [];
//             selectedOption = options.filter((opt: any) =>
//               currentValues.includes(opt.value)
//             );
//           } else {
//             // For single-select
//             selectedOption = options.find(
//               (opt: any) => opt.value === field.value
//             );
//           }

//           return (
//             <TableSelectMulti
//               {...field}
//               options={options}
//               value={selectedOption || value || null}
//               setSelectSearchValue={setSelectSearchValue}
//               onChange={(selected: any) => {
//                 if (isMulti) {
//                   // For multi-select, store array of values
//                   const values = selected
//                     ? selected.map((s: { value: string | number }) => s.value)
//                     : [];
//                   field.onChange(values);
//                 } else {
//                   // For single-select, store single value
//                   field.onChange(selected?.value || "");
//                 }
//               }}
//               disabled={disabled}
//             />
//           );
//         }}
//       />
//       {errors[name] && (
//         <p className="text-red-600 text-xs capitalize text-start">
//           {errors[name]?.message}
//         </p>
//       )}
//     </div>
//   );
// };

// export default FormInputSelectMulti;
