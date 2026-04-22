import React from "react";

function TableHeader({
  value,
  thIndex,
  totalHeaders,
  action,
}: {
  value?: any;
  thIndex?: number;
  totalHeaders?: number;
  action?: boolean;
}) {
  return (
    // <th
    //   className={`text-[--text-color] text-font13 text-left font-medium border border-[--border] px-3 py-[6px] border-t-0 uppercase ${item?.width}`}
    // >
    //   {item.label}asd
    // </th>
    <th
      className={` px-4 py-[7px] ${
        value?.align || "text-left"
      } text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase ${
        value?.width
      } ${
        action && thIndex && totalHeaders
          ? thIndex < totalHeaders - 1
            ? ""
            : "border-l"
          : ""
      } `}
    >
      {value?.label}
    </th>
  );
}

export default TableHeader;
