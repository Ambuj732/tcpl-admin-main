"use client";
import Switchbutton from "@/component/Switchbutton";
import React, { useState } from "react";
import { FaBarsStaggered } from "react-icons/fa6";
import { IoMdArrowDropright } from "react-icons/io";
import { RiCloseCircleFill } from "react-icons/ri";
import AuthorizationModel from "./AuthorizationModel";
import EmailModel from "./EmailModel";
import EmailSucessModel from "./EmailSucessModel";

function Communication() {
  const [auth, setAuth] = useState(false);
  const [email, setEmail] = useState(false);
  const [emailsucess, setEmailsucess] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const range = [
    { tag: "Role Setup and Permeation" },
    { tag: "User Setup" },
    { tag: "SMTP Mail Configuration" },
    { tag: "Two-Factor Authentication " },
    { tag: "Communications" },
  ];
  return (
    <>
      <AuthorizationModel model={auth} setModel={setAuth} />
      <EmailModel model={email} setModel={setEmail} />
      <EmailSucessModel model={emailsucess} setModel={setEmailsucess} />
      <div className="w-full lg:w-[70%] h-full  border-s border-[--border]">
        <div className=" w-full flex justify-between items-center border-b border-[--border] relative">
          <h3 className="text-font15 md:text-font18 text-[--text-color] font-semibold  py-2 px-3">
            Communications
          </h3>
          <button
            onClick={() => {
              setDrawer(!drawer);
            }}
            type="button"
            className="w-[40px] h-[40px] flex justify-center items-center bg-[--hover] lg:hidden"
          >
            <FaBarsStaggered className="text-[--bg-white] text-font18 font-semibold" />
          </button>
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
        <div className="w-full px-3 py-4">
          <div className="w-full border border-[--border] mb-5">
            <div className="flex justify-between items-center w-full border-b border-[--border] ">
              <div className="text-[--text-color] font-semibold text-font15 px-3 py-2">
                Message Setting
              </div>
              <div className="flex items-center gap-x-4">
                <Switchbutton />
                <button
                  onClick={() => {
                    setAuth(!auth);
                  }}
                  type="button"
                  className="text-[--bg-white] text-font15 bg-[--green] px-4 py-2 uppercase font-medium hover:bg-[--hover] transition-all duration-300 ease-in"
                >
                  Change
                </button>
              </div>
            </div>
            <div className="w-full px-4 py-3">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-4">
                <div className="w-full mb-4">
                  <div className="w-full mb-1 text-left">
                    <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                      MSG Service Provided by :
                    </label>
                  </div>
                  <input
                    type="text"
                    placeholder="MSG  Service Provided by"
                    name="title"
                    className="form-control"
                  />
                </div>
                <div className="w-full mb-4">
                  <div className="w-full mb-1 text-left">
                    <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                      Authorization Code :
                    </label>
                  </div>
                  <input
                    type="text"
                    placeholder="Authorization Code"
                    name="title"
                    className="form-control"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="w-full border border-[--border] mb-4">
            <div className="flex justify-between items-center w-full border-b border-[--border] ">
              <div className="text-[--text-color] font-semibold text-font15 px-3 py-2">
                Message Setting
              </div>
              <div className="flex items-center gap-x-4">
                <Switchbutton />
                <button
                  onClick={() => {
                    setEmailsucess(!emailsucess);
                  }}
                  type="button"
                  className="text-[--bg-white] text-font15 bg-[--green] px-4 py-2 uppercase font-medium hover:bg-[--hover] transition-all duration-300 ease-in"
                >
                  Change
                </button>
              </div>
            </div>
            <div className="w-full px-4 py-3">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-4">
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
                      Mail Server :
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
                    type="text"
                    placeholder="Password"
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
                    placeholder="Protocol"
                    name="title"
                    className="form-control"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Communication;
