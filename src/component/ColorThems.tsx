import React from "react";
import { IoMdArrowDropdown } from "react-icons/io";

function ColorThems({ model, setModel }: any) {
  return (
    <>
      {model && (
        <>
          <div className="fixed bottom-[50px] max-w-[270px] w-full right-4 bg-[--background] shadow-md border border-[--border] px-3 py-3">
            <p className="text-[--text-color] text-font14 font-medium uppercase mb-2">
              change color
            </p>
            <ul className="inline-flex gap-x-3">
              <li>
                <button
                  type="button"
                  className="w-[23px] h-[23px] bg-[--green] "
                ></button>
              </li>
              <li>
                <button
                  type="button"
                  className="w-[23px] h-[23px] bg-[--error] "
                ></button>
              </li>
              <li>
                <button
                  type="button"
                  className="w-[23px] h-[23px] bg-[--hover] "
                ></button>
              </li>
              <li>
                <button
                  type="button"
                  className="w-[23px] h-[23px] bg-[--services]"
                ></button>
              </li>
              <li>
                <button
                  type="button"
                  className="w-[23px] h-[23px] bg-[--blue-green]"
                ></button>
              </li>
              <li>
                <button
                  type="button"
                  className="w-[23px] h-[23px] bg-[--placeholder]"
                ></button>
              </li>
              <li>
                <button
                  type="button"
                  className="w-[23px] h-[23px] bg-[--orange]"
                ></button>
              </li>
            </ul>
          </div>
          <div className="absolute bottom-[32px] right-[20px]">
            <IoMdArrowDropdown className="text-[--hover] text-font30 font-medium" />
          </div>
        </>
      )}
    </>
  );
}

export default ColorThems;
