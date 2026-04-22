import React from "react";

const DashBoardStatus = ({ statusbar }: { statusbar: string }) => {
  const statusColor: any = {
    // Pending: "bg-yellow",

    Successful: "bg-[#3EA089] text-[#ffffff]",
    Pending: "bg-[#F39C12] text-[#ffffff]",
    Fail: "bg-[#F64848] text-[#ffffff]",
  };
  const backgroundColor = statusColor[statusbar] || "bg-yellow";
  return (
    <>
      <div
        className={`w-full text-font12 font-normal bg ${backgroundColor} px-3 py-2 transition-all ease-in rounded-2xl max-w-[150px] mx-auto`}
      >
        {statusbar}
      </div>
    </>
  );
};

export default DashBoardStatus;
