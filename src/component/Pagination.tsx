import React from "react";
import { RiForwardEndMiniFill } from "react-icons/ri";
import { RiSkipForwardMiniFill } from "react-icons/ri";
import { AiFillFastBackward } from "react-icons/ai";
import { AiFillStepBackward } from "react-icons/ai";
import { FaFastBackward, FaStepBackward, FaStepForward } from "react-icons/fa";
import { FaForwardFast } from "react-icons/fa6";
function Pagination({
  totalPages,
  pageNumber,
  setPageNumber,
  page_size,
  totalcount,
}: {
  totalPages: number;
  pageNumber: number;
  setPageNumber: any;
  totalcount: number;
  page_size: number;
}) {
  const renderPageNumbers = () => {
    const pageNumbers = [];

    // Render first page
    pageNumbers.push(
      <button
        key={1}
        onClick={() => setPageNumber(1)}
        disabled={pageNumber === 1}
        className={` ${
          pageNumber === 1 ? `text-[--green]` : "text-[--text-color]"
        } flex justify-center items-center py-1 px-1 text-font13 family rounded-sm  hover:text-[--green]`}
      >
        {1}
      </button>
    );

    // Render ellipsis if necessary
    if (pageNumber > 3) {
      pageNumbers.push(
        <span key="ellipsis1" className="px-1">
          ...
        </span>
      );
    }

    // Render page numbers around the current page
    const startPage = Math.max(2, pageNumber - 1);
    const endPage = Math.min(totalPages - 1, pageNumber + 1);

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(
        <button
          key={i}
          onClick={() => setPageNumber(i)}
          className={` ${
            pageNumber === i ? `text-[--green]` : "text-[--text-color]"
          } flex justify-center items-center py-1 px-1 text-font13 family rounded-sm  hover:text-[--green]`}
        >
          {i}
        </button>
      );
    }
    // Render ellipsis if necessary
    if (pageNumber < totalPages - 2) {
      pageNumbers.push(
        <span key="ellipsis2" className="px-1">
          ...
        </span>
      );
    }
    // Render last page
    if (totalPages > 1) {
      pageNumbers.push(
        <button
          key={totalPages}
          onClick={() => setPageNumber(totalPages)}
          disabled={pageNumber === totalPages}
          className={` ${
            pageNumber === totalPages ? `text-[--green]` : "text-[--text-color]"
          } flex justify-center items-center py-1 px-1 text-font13 family rounded-sm  hover:text-[--green]`}
        >
          {totalPages}
        </button>
      );
    }

    return pageNumbers;
  };

  return (
    <div className="w-full px-3 py-2 flex md:justify-between items-center border-[--border] border-t justify-center absolute bottom-0 left-0 right-0 bg-white z-[1]">
      {totalcount > 0 ? (
        <>
          <div className="w-full hidden md:block">
            <p className="text-font12 font-medium text-[--text-color]">
              Showing {totalcount > page_size ? page_size : totalcount} of{" "}
              {totalcount} results
            </p>
          </div>
          <div className="flex items-center gap-2 justify-end">
            <button
              type="button"
              className="paginate"
              onClick={() => setPageNumber(1)}
              disabled={pageNumber === 1}
            >
              <FaFastBackward className="font-normal text-font12" />
            </button>
            <button
              type="button"
              className="paginate"
              onClick={() => setPageNumber(pageNumber - 1)}
              disabled={pageNumber === 1}
            >
              <FaStepBackward className="font-normal text-font12" />
            </button>
            {/* <button
          type="button"
          className="w-[27px] h-[27px]  rounded-sm flex justify-center items-center text-[--text-color] text-font14 hover:bg-[--green] hover:text-[--bg-white]"
        > */}
            {renderPageNumbers()}
            {/* </button> */}
            <button
              type="button"
              className="paginate"
              onClick={() => setPageNumber(pageNumber + 1)}
              disabled={pageNumber === totalPages || pageNumber >= totalPages}
            >
              <FaStepForward className="font-normal text-font12" />
            </button>
            <button
              type="button"
              className="paginate"
              onClick={() => setPageNumber(totalPages)}
              disabled={pageNumber === totalPages || pageNumber >= totalPages}
            >
              <FaForwardFast className="font-normal text-font12" />
            </button>
          </div>
        </>
      ) : (
        <div className="w-full hidden md:block">
          <p className="text-font12 font-medium text-[--text-color]">
            Oops! We couldn&apos;t find any records.
          </p>
        </div>
      )}
    </div>
  );
}

export default Pagination;
