import icon from "@/img/searchicon.svg";
import Image from "next/image";
import React, { useState } from "react";
import { FaFilter } from "react-icons/fa";
import { HiOutlineBars3 } from "react-icons/hi2";
import OptionSelect from "./OptionSelect";
import PageSize from "./PageSize";
import SortingFilter from "./SortingFilter";

function Sorting({
  page_size,
  setPage_size,
  optionSelect,
  setOptionSelect,
  setTableSearch,
  tableSearch,
  children,
  setFilterDrawer,
  filterDrawer,
}: // filter,
// setFilter,
{
  page_size?: number;
  setPage_size: React.Dispatch<React.SetStateAction<number>>;
  optionSelect?: any;
  setOptionSelect?: any;
  setTableSearch?: any;
  tableSearch?: string;
  // filter: any;
  // setFilter: any;
  children?: React.ReactNode;
  setFilterDrawer?: any;
  filterDrawer?: boolean;
}) {
  // const pagenumber1 = useRef(null);
  // useOutsideClick(pagenumber, () => {
  //   setSort("");
  // });
  const [filter, setFilter] = useState<boolean>(false);
  return (
    <>
      <SortingFilter
        setFilter={setFilter}
        filter={filter}
        page_size={page_size as number}
        setPage_size={setPage_size}
      />

      <div className="w-full  border-b-[--border] border-b-[1px] py-2 px-3">
        <div className="flex justify-start md:justify-between w-full gap-2">
          <div>
            <div className="relative hidden gap-x-3 md:flex justify-start w-full ">
              {/* page size */}
              {page_size && (
                <PageSize page_size={page_size} setPage_size={setPage_size} />
              )}
              {/* export */}
              {optionSelect && (
                <OptionSelect
                  optionSelect={optionSelect}
                  setOptionSelect={setOptionSelect}
                />
              )}
            </div>
          </div>
          {children}
          <div className="relative flex items-center w-full md:w-auto rounded-[4px] gap-x-2">
            {/* filter btn */}
            <button
              type="button"
              className="!w-fit !py-[6px] relative px-2 rounded-[4px]  border border-[--border] block md:hidden"
            >
              <div
                className="flex justify-center items-center "
                onClick={() => setFilter(!filter)}
              >
                <HiOutlineBars3 className="size-5 text-[--green]" />
              </div>
            </button>
            {/* search bar */}
            <div className="flex justify-center items-center h-[35px]  rounded-md  border border-[--border] overflow-hidden w-full md:w-[220px] ">
              <input
                type="search"
                placeholder="Search....."
                // value={tableSearch}
                onChange={(e) => {
                  setTableSearch(e.target.value);
                }}
                // className="focus:outline-none appearance-none border-0 !py-0 text-font12 w-[180px]"
                className="py-[6px] text-font13 border-0 rounded-[4px] font-medium focus:outline-0 text-[--text-color] w-full  focus:ring-0 placeholder:!font-medium placeholder:text-[--placeholder] placeholder:text-font14 "
              />
              <div className="pr-3">
                <Image
                  src={icon}
                  width={0}
                  height={0}
                  alt=""
                  className="size-4"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={
                setFilterDrawer
                  ? () => setFilterDrawer(!filterDrawer)
                  : undefined
              }
              className="!w-fit !py-[11px] relative px-3 rounded-[4px] h-[35px] border border-[--border]"
            >
              <div className="flex justify-center items-center ">
                <FaFilter className="size-3 text-[--green]" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sorting;
