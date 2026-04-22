"use client";
import FocusTrap from "focus-trap-react";
import { useEffect, useRef } from "react";
import { IoMdClose } from "react-icons/io";
function Model({ model, modeltitle, children, handleClose, className }: any) {
  const mainDivRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (model && mainDivRef.current) {
      mainDivRef.current.focus();
    }
  }, [model]);
  return (
    <>
      {model && (
        <div className="  overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <FocusTrap active={model}>
            <div
              className={`relative  w-full max-w-[380px] max-h-[calc(100%-10px)] overflow-y-auto horizontal-scroll ${className}`}
            >
              <div className="relative bg-[--bg-white] rounded-md shadow ">
                <div className="flex items-center justify-between p-4 border-b rounded-t bg-[--background] border-[--border] ">
                  <h3 className="text-font16 font-semibold text-[--text-color] uppercase">
                    {modeltitle}
                  </h3>
                  {handleClose && (
                    <button
                      type="button"
                      className=" bg-[--green] text-[--bg-white] rounded-full text-sm w-[20px] h-[20px] ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                      data-modal-hide="default-modal"
                      onClick={handleClose}
                    >
                      <IoMdClose />
                    </button>
                  )}
                </div>
                {children}
              </div>
            </div>
          </FocusTrap>
        </div>
      )}
    </>
  );
}

export default Model;
