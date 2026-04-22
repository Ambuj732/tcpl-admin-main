import React from "react";

function Switchbutton({ isdeactive, toggelclick, disabled }: any) {
  return (
    <label
      className={`inline-flex items-center ${
        disabled ? "cursor-not-allowed" : "cursor-pointer"
      }`}
    >
      <div className="relative border border-[--border] rounded-full">
        <input
          type="checkbox"
          value=""
          className="sr-only disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={toggelclick}
          disabled={disabled}
        />
        {/* <div className="relative w-7 h-4 bg-[--border] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white  after:rounded-full after:w-3 after:h-3 after:transition-all  peer-checked:bg-[--green]"></div> */}
        <div
          className={`h-[13px] w-[23px] rounded-full  shadow-inner  ${
            !isdeactive ? "bg-[--green]" : "bg-[--background]"
          }`}
        ></div>
        <div
          className={` shadow-switch-1 absolute  top-[1px] h-[11px] w-[11px]  rounded-full  transition ${
            !isdeactive
              ? "left-[11px] bg-[--background]"
              : "left-[1px] bg-[--hover]"
          }`}
        ></div>
      </div>
    </label>
  );
}

export default Switchbutton;
