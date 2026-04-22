"use client";
import React, { useState } from "react";
import { IoHelpCircle, IoSettings } from "react-icons/io5";
import ColorThems from "./ColorThems";
function CopyRight() {
  const [color, setColor] = useState(false);

  return (
    <>
      <ColorThems model={color} setModel={setColor} />
      <div className="absolute bottom-0 w-full md:flex justify-between items-center px-5  bg-white border-[--border] border-t hidden z-[2] ">
        <div className="text-[--text-color] text-font13 font-normal py-[5px]">
          Copyright @ 2024 TCPL
        </div>

        {/* <button
          className="gap-x-3 flex"
          onClick={() => {
            setColor(!color);
          }}
        >
          <h5 className="text-[--text-color] text-font14 font-medium">
            Theme Colors
          </h5>
          <IoSettings className="text-font12 w-[22px] h-[22px] p-1 bg-[--hover] text-[--bg-white] rounded-full flex justify-center items-center animate-spin" />
        </button> */}
      </div>
    </>
  );
}

export default CopyRight;
