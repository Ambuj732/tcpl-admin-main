import Image from "next/image";
import React from "react";
import announce from "@/img/announce-img.jpg";
import announceicon from "@/img/announce-icon.svg";

import { IoMdClose } from "react-icons/io";
function AnnounceModel({ model, setModel }: any) {
  return (
    <>
      {model && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative p-4 w-full max-w-[700px] max-h-full">
            <div className="relative bg-[--background] rounded-md shadow p-3 ">
              <div className="grid grid-cols-12 items-center gap-x-5">
                <div className="col-span-full md:col-span-4 order-2 md:order-1">
                  <Image
                    src={announce}
                    width={0}
                    height={0}
                    alt=""
                    className="w-full"
                  />
                </div>
                <div className="col-span-full md:col-span-8 order-1 md:order-2">
                  <div className="flex justify-between  w-full mb-4">
                    <Image src={announceicon} width={0} height={0} alt="" />
                    <button
                      type="button"
                      className=" bg-[--green] text-[--bg-white] rounded-full text-sm w-6 h-6 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                      data-modal-hide="default-modal"
                      onClick={() => setModel(!model)}
                    >
                      <IoMdClose />
                    </button>
                  </div>
                  <div className="w-full mb-4">
                    <h6 className="text-[--text-color] text-font16 uppercase font-semibold mb-2">
                      clear and organized way to manage and create
                    </h6>
                    
                  </div>
                  <div className="flex justify-between items-center w-full mb-4 md:mb-0">
                    <p className="text-[--text-color] text-font14 font-medium">
                      Super admin, 01-02-2024
                    </p>
                    <button
                      type="button"
                      className="text-[--green] text-font14 border border-[--green] px-4 py-[2px] rounded-sm hover:bg-[--green] hover:text-[--bg-white]"
                    >
                      New
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AnnounceModel;
