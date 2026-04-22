"use client";
import React, { useState } from "react";
import { RiArrowDownSLine } from "react-icons/ri";
import { TbMenu2 } from "react-icons/tb";
function Tabs({
  aboutTab,
  setAboutTab,
  array,
  setPage_size,
  setOptionSelect,
  setTableSearch,
}: any) {
  const [dro, setDrp] = useState(array[0]?.tb);
  const [disp, setDisp] = useState(false);

  const handleTabClick = (value: any) => {
    setAboutTab(value);
    if (setTableSearch) {
      setTableSearch("");
    }
    if (setPage_size) {
      setPage_size(20);
    }
    if (setOptionSelect) {
      setOptionSelect("select...");
    }
    setDrp(value);
    setDisp(!disp);
  };
  return (
    <div className="w-full border-[--border] border-b">
      <div className="block md:hidden">
        <button
          type="button"
          onClick={() => setDisp(!disp)}
          className=" h-[32px] flex items-center tabbutton-mobile"
        >
          {dro}
          <RiArrowDownSLine className="text-font20 font-medium text-[--green] ms-1" />
        </button>
        {disp && (
          <div className="absolute  z-[4] bg-[--bg-white] shadow-md border border-[--border] border-s-0">
            <ul className="md:flex overflow-auto whitespace-nowrap horizontal-scroll ">
              {array.map((item: any, index: number) => (
                <li key={index}>
                  <button
                    type="button"
                    className={`tabbutton-mobile cursor-pointer ${
                      item.setvalue === aboutTab
                        ? "bg-[#3ea089] !text-[--bg-white]"
                        : "bg-white"
                    }`}
                    onClick={() => handleTabClick(item.setvalue)}
                  >
                    {item.tb}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <ul className="md:flex overflow-auto whitespace-nowrap horizontal-scroll hidden">
        {array.map((item: any, index: number) => (
          <li key={index}>
            <button
              type="button"
              className={`tabbutton cursor-pointer ${
                item.setvalue === aboutTab
                  ? "bg-[#3ea089] !text-[--bg-white]"
                  : "bg-white"
              }`}
              onClick={() => handleTabClick(item.setvalue)}
            >
              {item.tb}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tabs;
