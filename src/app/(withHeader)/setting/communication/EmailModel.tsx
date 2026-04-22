import Model from "@/component/Model";
import React from "react";
import { IoMdClose } from "react-icons/io";

function EmailModel({ model, setModel }: any) {
  return (
    <>
      {model && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative p-4 w-full max-w-[480px] max-h-full">
            <div className="relative bg-[--bg-white] rounded-md shadow ">
              <div className="flex items-center justify-between p-4 border-b rounded-t bg-[--background] border-[--border] ">
                <h3 className="text-font16 font-semibold text-[--text-color] uppercase">
                  change Email
                </h3>
                <button
                  type="button"
                  className=" bg-[--green] text-[--bg-white] rounded-full text-sm w-6 h-6 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                  data-modal-hide="default-modal"
                  onClick={() => setModel(!model)}
                >
                  <IoMdClose />
                </button>
              </div>
              <form>
                <div className="p-4">
                  <div className="w-full mb-4">
                    <div className="w-full mb-1 text-left">
                      <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                        Sending Port No.
                      </label>
                    </div>

                    <input
                      type="text"
                      placeholder="Sending Port No"
                      name="title"
                      className="form-control"
                    />
                  </div>
                  <div className="w-full mb-4">
                    <div className="w-full mb-1 text-left">
                      <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                        Mail Server
                      </label>
                    </div>

                    <input
                      type="text"
                      placeholder="Mail Server"
                      name="title"
                      className="form-control"
                    />
                  </div>
                  <div className="w-full mb-4">
                    <div className="w-full mb-1 text-left">
                      <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                        Protocol
                      </label>
                    </div>

                    <input
                      type="text"
                      placeholder="Protocol "
                      name="title"
                      className="form-control"
                    />
                  </div>
                  <div className="w-full mb-4">
                    <div className="w-full mb-1 text-left">
                      <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                        Username
                      </label>
                    </div>

                    <input
                      type="text"
                      placeholder="Username"
                      name="title"
                      className="form-control"
                    />
                  </div>
                  <div className="w-full mb-4">
                    <div className="w-full mb-1 text-left">
                      <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                        Password
                      </label>
                    </div>

                    <input
                      type="password"
                      placeholder="Password"
                      name="title"
                      className="form-control"
                    />
                  </div>
                  <div className="flex justify-center items-center gap-x-3">
                    <button type="button" className="button !px-5">
                      Cancel
                    </button>
                    <button type="button" className="button !px-5">
                      Submit
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default EmailModel;
