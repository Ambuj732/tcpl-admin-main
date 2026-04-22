"use client";
import React from "react";

function BreadcurmWrapper({ title, mainlink, thirdlink, children }: any) {
  return (
    <div className="w-full border-[--border] border-b px-3 py-2 bg-[--bg-white]">
      <div className="w-full flex justify-between items-center">
        <div className="float-start">
          <h3 className="text-[--text-color] text-font15 md:text-font18 font-semibold capitalize">
            {title}
          </h3>
          <div className="w-full hidden md:block">
            <ul className="flex gap-x-[2px]">
              <li className="text-[--text-color] text-font11 font-normal capitalize">
                {mainlink}
              </li>
              <li className="text-[--green] text-font11 font-normal capitalize">
                {thirdlink}
              </li>
            </ul>
          </div>
        </div>
        <div className="float-end">
          <div className="w-full">
            <ul className="gap-2 flex items-center">{children}</ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BreadcurmWrapper;
