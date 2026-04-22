"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import { customStyle } from "@/component/inputfield/SelectStyle";
import TableSelect from "@/component/inputfield/TableSelect";
import Texteditor from "@/component/forminputs/Texteditor";
import React, { useState } from "react";
import DatePicker from "react-multi-date-picker";
import InputIcon from "react-multi-date-picker/components/input_icon";
import { BsFillCloudUploadFill } from "react-icons/bs";
function Page() {
  const [value, setValue] = useState(new Date());
  return (
    <Maincontent>
      <Breadcurm
        title="Add Notice"
        mainlink="Masters / notice / create_notice"
        submitbtn="Submit"
        clearbtn="Cancel"
      />
      <div className=" py-4 w-full overflow-auto h-full pb-[50px] horizontal-scroll ">
        <div className="px-4 mb-3">
          <div className="grid grid-cols-12 gap-x-4">
            <div className="col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-4">
                <div className="w-full mb-1 text-left">
                  <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                    Title
                  </label>
                </div>

                <input
                  type="text"
                  placeholder="Title"
                  name="title"
                  className="form-control"
                />
              </div>
            </div>
            <div className="col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-4">
                <div className="w-full mb-1 text-left">
                  <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                    Date
                  </label>
                </div>

                <DatePicker
                  inputClass="custom-input focus:ring-0 "
                  arrow={true}
                  arrowClassName="text-[--text-color] text-font14"
                  render={<InputIcon />}
                  zIndex={50}
                />
              </div>
            </div>
            <div className="col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-4">
                <div className="w-full mb-1 text-left">
                  <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                    Expiry Date
                  </label>
                </div>

                <DatePicker
                  inputClass="custom-input focus:ring-0 "
                  arrow={true}
                  arrowClassName="text-[--text-color] text-font14"
                  render={<InputIcon />}
                  zIndex={50}
                />
              </div>
            </div>
            <div className="col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-3">
                <div className="w-full mb-1 text-left">
                  <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                    Notice Type
                  </label>
                </div>
                <TableSelect />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-x-4">
            <div className="col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-3">
                <div className="w-full mb-1 text-left">
                  <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                    Priority Level
                  </label>
                </div>
                <TableSelect />
              </div>
            </div>
            <div className="col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-3">
                <div className="w-full mb-1 text-left">
                  <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                    Audience
                  </label>
                </div>
                <TableSelect />
              </div>
            </div>
            <div className="col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-3">
                <div className="w-full mb-3 text-left">
                  <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                    Status
                  </label>
                </div>
                <div className="flex justify-start items-center gap-x-4">
                  <div className="flex items-center mb-4">
                    <input
                      id="default-radio-1"
                      type="radio"
                      value=""
                      name="default-radio"
                      className="w-4 h-4 text-[--green] border-[--green] focus:ring-[--green]  focus:ring-2"
                    />
                    <label
                      htmlFor="default-radio-1"
                      className="ms-2 text-sm font-normal text-[--text-color]"
                    >
                      Active
                    </label>
                  </div>
                  <div className="flex items-center mb-4">
                    <input
                      id="default-radio-2"
                      type="radio"
                      value=""
                      name="default-radio"
                      className="w-4 h-4 text-[--green] border-[--green] focus:ring-[--green]  focus:ring-2"
                    />
                    <label
                      htmlFor="default-radio-2"
                      className="ms-2 text-sm font-normal text-[--text-color]"
                    >
                      Inactive
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12">
            <div className="w-full mb-1 text-left">
              <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                Discreption
              </label>
            </div>
            <Texteditor style="w-full h-auto col-span-12 mb-5" />
          </div>
          <div className="grid grid-cols-12 gap-x-4">
            <div className="w-full col-span-full md:col-span-6 xl:col-span-3 mb-3">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Attachments
                </label>
              </div>

              <div className="flex items-center justify-center w-full h-40  border border-[--border] cursor-pointer">
                <label
                  htmlFor="dropzone-file"
                  className="flex flex-col items-center justify-center w-full "
                >
                  <div className="flex flex-col items-center justify-center ">
                    <BsFillCloudUploadFill className="text-[--green] text-font30 font-extrabold" />
                    <p className="mb-2 text-sm text-[--text-color] mt-2">
                      Drag and drop a image here or click
                    </p>
                    <div className="button mt-2">Upload</div>
                  </div>
                  <input id="dropzone-file" type="file" className="hidden" />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Maincontent>
  );
}

export default Page;
