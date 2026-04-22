import React from "react";

function TableRows({
  cell,
  thIndex,
  totalHeaders,
  action,
}: {
  cell?: any;
  thIndex: number;
  totalHeaders: number;
  action: boolean;
}) {
  return (
    <td
      className={` px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium ${
        action && thIndex && totalHeaders
          ? thIndex < totalHeaders - 1
            ? ""
            : "border-l"
          : ""
      } `}
    >
      {cell || <span className="-tracking-[0.12em]">--</span>}
    </td>
  );
}

export default TableRows;
