"use client";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import Link from "next/link";
import React, { useState } from "react";
import { FaBarsStaggered } from "react-icons/fa6";
import { IoMdArrowDropright } from "react-icons/io";
import { RiCloseCircleFill } from "react-icons/ri";

function UserSetup() {
  const [page_size, setPage_size] = useState(20);
  const [optionSelect, setOptionSelect] = useState("select...");
  const [drawer, setDrawer] = useState(false);
  const range = [
    { tag: "Role Setup and Permeation" },
    { tag: "User Setup" },
    { tag: "SMTP Mail Configuration" },
    { tag: "Two-Factor Authentication " },
    { tag: "Communications" },
  ];
  return (
    <div className="w-full lg:w-[70%] h-full  border-s border-[--border]">
      <div className="h-[calc(100%-20px)] overflow-hidden w-full">
        <div className="w-full  h-full relative ">
          <div className=" w-full flex justify-between items-center border-b border-[--border] relative">
            <h3 className="text-font15 md:text-font18 text-[--text-color] font-semibold  py-2 px-3">
              User Setup
            </h3>
            <div className="flex">
              <Link href={""} className="button me-3 !py-[6px] my-1">
                Add New User
              </Link>
              <button
                onClick={() => {
                  setDrawer(!drawer);
                }}
                type="button"
                className="w-[40px] h-[40px] flex justify-center items-center bg-[--hover] lg:hidden"
              >
                <FaBarsStaggered className="text-[--bg-white] text-font18 font-semibold" />
              </button>
            </div>

            {drawer && (
              <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-start items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
                <ul className="bg-[--bg-white] h-full w-full max-w-[250px]">
                  <li className="flex justify-between items-center border-b border-[--border] bg-[--slider-bg]">
                    <h5 className="text-[--text-color] text-font16 font-semibold px-3">
                      Setting
                    </h5>
                    <button
                      type="button"
                      onClick={() => {
                        setDrawer(!drawer);
                      }}
                      className="w-[40px] h-[40px] flex justify-center items-center bg-[--hover]"
                    >
                      <RiCloseCircleFill className="text-[--bg-white] text-font20 font-medium" />
                    </button>
                  </li>

                  {range.map((item, index) => (
                    <li
                      className="border-b border-[--border] hover:bg-[--slider-bg]"
                      key={index}
                    >
                      <button
                        type="button"
                        className="w-full px-3 py-3 text-[--text-color] text-font14 font-medium text-left flex justify-between items-center"
                      >
                        <p>{item.tag}</p>
                        <IoMdArrowDropright className="text-[--green] text-font20 font-bold" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <Sorting
            page_size={page_size}
            setPage_size={setPage_size}
            setOptionSelect={setOptionSelect}
            optionSelect={optionSelect}
          />
          <div className="w-full h-full relative  ">
            <div className="h-[calc(100%-143px)] whitespace-nowrap w-full overflow-auto horizontal-scroll">
              <table className="w-full border-collapse border-s-0 border-e-0">
                <thead className="bg-[--background] sticky top-0 z-[1]">
                  <tr>
                    <th className="tblheader w-[60px]">
                      <input
                        id="default-checkbox"
                        type="checkbox"
                        value=""
                        className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                      />
                    </th>
                    <th className="tblheader text-left w-[120px]">Sr.No.</th>
                    <th className="tblheader text-left">Name</th>
                    <th className="tblheader text-left">Role Name</th>
                    <th className="tblheader text-left">Email ID</th>
                    <th className="tblheader text-left">Number</th>
                    <th className="tblheader text-left">User Name</th>
                    <th className="tblheader text-left">Passwords</th>
                    <th className="tblheader text-left">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th className="tblheader">
                      <input
                        id="default-checkbox"
                        type="checkbox"
                        value=""
                        className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                      />
                    </th>

                    <td className="tblbody text-left">01</td>
                    <td className="tblbody text-left">Mathieu Diab</td>
                    <td className="tblbody text-left">Department</td>

                    <td className="tblbody text-left">abc@gmail.com</td>
                    <td className="tblbody text-left">89589 08659</td>
                    <td className="tblbody text-left">Mathieu Diab</td>
                    <td className="tblbody text-left">ABC123</td>

                    <td className="tblbody text-center"></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* <Pagination /> */}
        </div>
      </div>
    </div>
  );
}

export default UserSetup;
