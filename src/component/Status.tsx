import React from "react";

const StatusButton = ({ statusbar }: { statusbar: string }) => {
  const statusColor: any = {
    NEW: "border-[#3EA089] text-[#3EA089] hover:bg-[#3EA089] hover:text-[#ffffff]",
    SETTLED:
      "border-[#3EA089] text-[#3EA089] hover:bg-[#3EA089] hover:text-[#ffffff]",
    PENDING:
      "border-[#FF851B] text-[#FF851B] hover:bg-[#FF851B] hover:text-[#ffffff]",
    Processing:
      "border-[#0073B7] text-[#0073B7] hover:bg-[#0073B7] hover:text-[#ffffff]",
    Fulfilled:
      "border-[#DD4B39] text-[#DD4B39] hover:bg-[#DD4B39] hover:text-[#ffffff]",
    Completed:
      "border-[#43916F] text-[#43916F] hover:bg-[#43916F] hover:text-[#ffffff]",
    Cancelled:
      "border-[#FF851B] text-[#FF851B] hover:bg-[#FF851B] hover:text-[#ffffff]",
    "PARTIALLY APPROVED":
      "border-[#FF851B] text-[#FF851B] hover:bg-[#FF851B] hover:text-[#ffffff]",
    OnHold:
      "border-[#F012BE] text-[#F012BE] hover:bg-[#F012BE] hover:text-[#ffffff]",
    Backordered:
      "border-[#001F3F] text-[#001F3F] hover:bg-[#001F3F] hover:text-[#ffffff]",
    Invoiced:
      "border-[#605CA8] text-[#605CA8] hover:bg-[#605CA8] hover:text-[#ffffff]",
    ACTIVE:
      "border-[#3EA089] text-[#3EA089] hover:bg-[#3EA089] hover:text-[#ffffff]",
    INACTIVE:
      "border-[#E55642] text-[#E55642] hover:bg-[#E55642] hover:text-[#ffffff]",
    Active:
      "border-[#3EA089] text-[#3EA089] hover:bg-[#3EA089] hover:text-[#ffffff]",
    PROCESSING:
      "border-[#F012BE] text-[#F012BE] hover:bg-[#F012BE] hover:text-[#ffffff]",
    RESOLVED:
      "border-[#0073B7] text-[#0073B7] hover:bg-[#0073B7] hover:text-[#ffffff]",
    APPROVED:
      "border-[#43916F] text-[#43916F] hover:bg-[#43916F] hover:text-[#ffffff]",
    SUCCESS:
      "border-[#43916F] text-[#43916F] hover:bg-[#43916F] hover:text-[#ffffff]",
    REVERSED:
      "border-[#E55642] text-[#E55642] hover:bg-[#E55642] hover:text-[#ffffff]",
    CANCELLED:
      "border-[#E55642] text-[#E55642] hover:bg-[#E55642] hover:text-[#ffffff]",
    REJECTED:
      "border-[#E55642] text-[#E55642] hover:bg-[#E55642] hover:text-[#ffffff]",
  };
  const backgroundColor = statusColor[statusbar] || "bg-yellow";
  return (
    <>
      <div
        className={`w-full min-w-[90px] text-font12 font-medium border ${backgroundColor} p-[2px] transition-all ease-in uppercase text-center`}
      >
        {statusbar}
      </div>
    </>
  );
};

export default StatusButton;
