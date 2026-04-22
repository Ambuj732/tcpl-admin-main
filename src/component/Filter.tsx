"use client";
import React, { useState } from "react";
import { HiFilter } from "react-icons/hi";
import { RiEdit2Fill } from "react-icons/ri";
import { IoTrashSharp } from "react-icons/io5";
import Model from "./Model";
function Filter({ addbtn, model, setModel }: any) {
  return (
    <div className="w-full flex justify-between items-center px-3 py-2 border-b border-[--border]">
      <div className=" relative">
        <ul className="gap-[6px] flex">
          <li className="relative">
            <button
              type="button"
              className="w-[35px] h-[35px] border border-[--border] flex items-center justify-center rounded-s-md"
            >
              <HiFilter className="text-[--green] text-font18 font-bold" />
            </button>
          </li>
          <li className="relative">
            <button
              type="button"
              className="w-[35px] h-[35px] border border-[--border] flex items-center justify-center"
            >
              <RiEdit2Fill className="text-[--green] text-font18 font-bold" />
            </button>
          </li>
          <li className="relative">
            <button
              type="button"
              className="w-[35px] h-[35px] border border-[--border] flex items-center justify-center rounded-e-md"
            >
              <IoTrashSharp className="text-[--green] text-font18 font-bold" />
            </button>
          </li>
        </ul>
      </div>
      <div className="">
        <ul className="flex gap-[6px]">
          <li>
            <button
              type="button"
              className="button !px-4"
              onClick={() => {
                setModel(!model);
              }}
            >
              {addbtn}
            </button>
          </li>
        </ul>
      </div>
      <Model />
    </div>
  );
}

export default Filter;
