import React, { Children } from "react";

function TableResponsive({ children }: any) {
  return (
    <div className="w-full h-full">
      <div className="relative h-[calc(100%-134px)] md:h-[calc(100%-143px)] ">
        {children}
      </div>
    </div>
  );
}

export default TableResponsive;
