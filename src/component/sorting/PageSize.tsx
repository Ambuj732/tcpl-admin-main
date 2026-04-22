import { Globalcontext } from "@/global/GlobalContext";
import { useOutsideClick } from "@prismane/core/hooks";
import React, { useCallback, useRef, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { RiArrowUpSFill } from "react-icons/ri";
import { useOnClickOutside } from "usehooks-ts";
function PageSize({ page_size, setPage_size }: any) {
  // const { actionPage,  } = Globalcontext();
  const [actionPage, setActionPage] = useState("");

  const handelPageSize = useCallback(() => {
    if (actionPage === "pagesize") {
      setActionPage("");
    } else {
      setActionPage("pagesize");
    }
  }, [setActionPage, actionPage]);
  const pagenumber = useRef(null);
  const handleClickOutside = () => {
    setActionPage("");
  };
  useOnClickOutside(pagenumber, handleClickOutside);
  return (
    <>
      <button
        ref={pagenumber}
        onClick={handelPageSize}
        type="button"
        className="relative w-[70px] py-[6px] border border-[--border] rounded-[4px]"
      >
        <div className="flex justify-center items-center ">
          <p className="font-medium text-font14 me-[6px] text-[--text-color] ">
            {page_size}
          </p>
          {actionPage === "pagesize" ? (
            <RiArrowUpSFill stroke="white" className="size-5 text-[--green]" />
          ) : (
            <IoMdArrowDropdown
              stroke="white"
              className="size-5 text-[--green]"
            />
          )}
        </div>
        {actionPage === "pagesize" && (
          <div
            className="absolute top-[38px] w-full left-0 right-0  bg-[--white] drop-shadow-xl rounded-[4px]"
            style={{ zIndex: "2" }}
          >
            <ul className="m-0 p-0 bg-[--white] border border-[--border] rounded-[4px]">
              {[20, 30, 50, 100].map(
                (item: number, index: number, array: any) => (
                  <li
                    key={item}
                    onClick={(e) => {
                      e.stopPropagation();
                      setPage_size(item);
                      setActionPage("");
                    }}
                    className={`block ${
                      array.length - 1 === index ? "" : "border-b"
                    } text-center border-[--border] px-[14px]  text-font13 font-medium   text-[--text-color]  py-[7px] hover:bg-[--background]`}
                  >
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>
        )}
      </button>
    </>
  );
}

export default PageSize;
