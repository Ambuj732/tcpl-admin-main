import React from "react";
// import dynamic from "next/dynamic";
// const Select = dynamic(() => import("react-select"));
import Select from "react-select";
import { customStyle, DropdownIndicator } from "./SelectStyle";
function TableSelectMulti({
  options,
  name,
  value,
  disabled,
  onChange,
  setSelectSearchValue,
}: any) {
  return (
    <Select
      components={{ DropdownIndicator }}
      value={value}
      onChange={onChange}
      name={name}
      options={options}
      isMulti={true}
      // onInputChange={(inputValue: any) => setSelectSearchValue(inputValue)}
      onInputChange={setSelectSearchValue}
      styles={customStyle}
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
      isDisabled={disabled}
    />
  );
}

export default TableSelectMulti;
