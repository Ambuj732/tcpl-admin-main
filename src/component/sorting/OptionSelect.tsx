import { Globalcontext } from "@/global/GlobalContext";
import { useOutsideClick } from "@prismane/core/hooks";
import React, { useRef, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { RiArrowUpSFill } from "react-icons/ri";
import { useOnClickOutside } from "usehooks-ts";

function OptionSelect({
  optionSelect,
  // pagenumber,
  setOptionSelect,
}: any) {
  // const { optionPage, setOptionPage } = Globalcontext();
  const [optionPage, setOptionPage] = useState("");
  const handelSelect = () => {
    if (optionPage === "optionselect") {
      setOptionPage("");
    } else {
      setOptionPage("optionselect");
    }
  };
  const pagenumber = useRef(null);
  const handleClickOutside = () => {
    setOptionPage("");
  };
  useOnClickOutside(pagenumber, handleClickOutside);

  // useOutsideClick(pagenumber, () => {
  //   setOptionPage("");
  // });
  return (
    <div ref={pagenumber}>
      <button
        type="button"
        className="relative py-[6px]  border border-[--border] rounded-[4px] w-[150px]"
        onClick={handelSelect}
      >
        <div className="flex justify-between items-center px-2 ">
          <p className="font-medium text-font14 me-[6px] text-[--text-color] ">
            {optionSelect}
          </p>
          {optionPage === "optionselect" ? (
            <RiArrowUpSFill stroke="white" className="size-5 text-[--green]" />
          ) : (
            <IoMdArrowDropdown
              stroke="white"
              className="size-5 text-[--green]"
            />
          )}
        </div>
        {optionPage === "optionselect" && (
          <div
            className="absolute top-[38px] w-full left-0 right-0  bg-[--white] drop-shadow-xl rounded-[4px] "
            style={{ zIndex: "2" }}
          >
            <ul className="m-0 p-0 bg-[--white] border border-[--border] rounded-[4px]">
              {["export", "delete"].map(
                (item: any, index: number, array: any) => (
                  <li
                    key={item}
                    onClick={(e) => {
                      e.stopPropagation();
                      setOptionSelect(item);
                      setOptionPage("");
                    }}
                    className={`block ${
                      array.length - 1 === index ? "" : "border-b"
                    } text-left border-[--border] px-2 hover:bg-[--background] hover text-font13 font-medium uppercase text-[--text-color]  py-[7px]`}
                  >
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>
        )}
      </button>
    </div>
  );
}

export default OptionSelect;
