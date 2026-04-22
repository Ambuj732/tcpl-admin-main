import React from "react";

const StaticValueShow = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => {
  return (
    <>
      <div className="w-full mb-3">
        <div className="w-full mb-1 text-left">
          <p className="text-[13px] mb-1 relative w-fit capitalize">{label}</p>
        </div>
        <div className="form-control !h-[42px] !bg-gray-100 cursor-not-allowed">
          {value || "--"}
        </div>
      </div>
    </>
  );
};

export default StaticValueShow;
