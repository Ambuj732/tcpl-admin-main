"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import TableSelect from "@/component/inputfield/TableSelect";
import Texteditor from "@/component/forminputs/Texteditor";
import React, { useState } from "react";
import { IoMdArrowDropdown, IoMdArrowDropup } from "react-icons/io";

function AddUser() {
  const [data, setData] = useState(false);
  return (
    <Maincontent>
      <Breadcurm
        title="Add New User"
        mainlink="Setting / Add New User"
        submitbtn="submit"
        clearbtn="cancel"
      />
      <div className=" w-full h-[calc(100%-50px)] overflow-auto horizontal-scroll">
        <div className="w-full p-4 ">
          <div className="grid grid-cols-12 gap-x-4">
            <div className="w-full mb-4 col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Name
                </label>
              </div>

              <input
                type="text"
                placeholder="Name"
                name="title"
                className="form-control"
              />
            </div>
            <div className="w-full mb-4 col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Email ID
                </label>
              </div>

              <input
                type="text"
                placeholder="Email ID"
                name="title"
                className="form-control"
              />
            </div>
            <div className="w-full mb-4 col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Number
                </label>
              </div>

              <input
                type="text"
                placeholder="Number"
                name="title"
                className="form-control"
              />
            </div>
          </div>
          <div className="grid grid-cols-12 gap-x-4">
            <div className="w-full mb-4 col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  User Name
                </label>
              </div>

              <input
                type="text"
                placeholder="User Name"
                name="title"
                className="form-control"
              />
            </div>
            <div className="w-full mb-4 col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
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
          </div>
          <div className="grid grid-cols-12 gap-x-4">
            <div className="col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
              <div className="w-full mb-5">
                <div className="w-full mb-1 text-left">
                  <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                    Role Name
                  </label>
                </div>
                <TableSelect />
              </div>
            </div>
          </div>
          <div className="h-full">
            <h6 className="text-font14 font-medium text-[--text-color] text-left capitalize mb-2">
              Permissions
            </h6>
            <div className=" w-full h-[calc(100%-266px)] whitespace-nowrap overflow-auto horizontal-scroll">
              <div className="h-full w-full">
                <table className="w-full border-collapse border-[--border] border">
                  <thead className="bg-[--background] sticky top-0 z-[1]">
                    <tr>
                      <th className="tblheader text-left border-[--border] border w-[1300px]">
                        Role Name
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        View
                      </th>
                      <th className="tblheader text-center border-[--border] border ">
                        Create
                      </th>
                      <th className="tblheader text-center border-[--border] border ">
                        Edit
                      </th>
                      <th className="tblheader text-center border-[--border] border ">
                        Delete
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="tblbody text-left border-[--border] border cursor-pointer">
                        Dashboard dshdksjdha ksajhdfsalodjkshlo
                      </td>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                    </tr>
                    <tr>
                      <td className="tblbody text-left border-[--border] border cursor-pointer">
                        Web
                      </td>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                    </tr>
                    <tr>
                      <td className="tblbody text-left border-[--border] border">
                        <div
                          className="w-full flex justify-between items-center cursor-pointer"
                          onClick={() => {
                            setData(!data);
                          }}
                        >
                          <p className="text-left"> Masters</p>
                          {data ? (
                            <IoMdArrowDropup className="text-[--green] text-font20" />
                          ) : (
                            <IoMdArrowDropdown className="text-[--green] text-font20" />
                          )}
                        </div>
                      </td>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                    </tr>
                    {data && (
                      <tr>
                        <td className="tblbody text-left border-[--border] border !text-font13 !font-normal !pl-9">
                          HSN/SAC
                        </td>
                        <th className="tblheader text-center border-[--border] border">
                          <input
                            id="default-checkbox"
                            type="checkbox"
                            value=""
                            className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                          />
                        </th>
                        <th className="tblheader text-center border-[--border] border">
                          <input
                            id="default-checkbox"
                            type="checkbox"
                            value=""
                            className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                          />
                        </th>
                        <th className="tblheader text-center border-[--border] border">
                          <input
                            id="default-checkbox"
                            type="checkbox"
                            value=""
                            className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                          />
                        </th>
                        <th className="tblheader text-center border-[--border] border">
                          <input
                            id="default-checkbox"
                            type="checkbox"
                            value=""
                            className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                          />
                        </th>
                      </tr>
                    )}
                    <tr>
                      <td className="tblbody text-left border-[--border] border cursor-pointer">
                        expense
                      </td>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                      <th className="tblheader text-center border-[--border] border">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                        />
                      </th>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Maincontent>
  );
}

export default AddUser;
