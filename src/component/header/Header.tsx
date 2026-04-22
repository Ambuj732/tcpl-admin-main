"use client";
import React, { startTransition, useState } from "react";
import avrat from "@/img/avtar.svg";
import { useRef } from "react";
import Image from "next/image";
import AvtarDropdown from "../AvtarDropdown";
import { useOutsideClick } from "@prismane/core/hooks";
import { Globalcontext } from "@/global/GlobalContext";
import Sidebar from "../sidebar/Sidebar";
import { FaBarsStaggered } from "react-icons/fa6";

function Header({ getData }: any) {
  const [avtar, setAvtar] = useState(false);
  const { hide, setHide, mobileSidebar, setMobileSidebar } = Globalcontext();
  // const [mobileSidebar, setMobileSidebar] = useState(false);
  const ref = useRef(null);
  useOutsideClick(ref, () => {
    setAvtar(false);
  });

  const showNavbar = () => {
    setMobileSidebar(true);
    setHide(true);
    if (typeof window !== undefined) {
      if (mobileSidebar) {
        document.body.style.overflow = "unset";
      } else {
        document.body.style.overflow = "hidden";
      }
    }
  };
  return (
    <>
      {mobileSidebar && (
        <div className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-start items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 lg:hidden">
          <div className="fixed top-0 bottom-0 left-0 z-[3] lg:hidden bg-[--background] max-w-[210px] lg:max-w-[185px] w-full border border-[--border] border-t-0 border-s-0 border-b-0 lg:border-e-0">
            <Sidebar />
          </div>
        </div>
      )}
      <div
        className={`fixed top-0 left-0 right-0 h-[55px] border-b border-[--border] z-[1] ${
          hide ? "lg:ml-[180px]" : "lg:ml-[60px]"
        }`}
      >
        <div className="flex w-full justify-between items-center h-[55px] px-3 lg:px-4">
          <div className="relative flex justify-start items-center">
            <button
              type="button"
              className="text-font16 bg-[--green] font-medium  lg:hidden w-[32px] h-[32px] flex justify-center items-center rounded-sm"
              onClick={() => startTransition(showNavbar)}
            >
              <FaBarsStaggered className="text-[--bg-white]" />
            </button>
            <div className="relative hidden lg:block">
              <p className="text-[--text-color] font-normal text-font13">
                Welcome Back!
              </p>
              <h4 className="text-[--text-color] font-semibold text-font16">
                {getData?.first_name} {getData?.last_name}
              </h4>
            </div>
          </div>
          <ul className="flex justify-end items-center">
            <li className="relative" ref={ref}>
              <button
                onClick={() => {
                  setAvtar(!avtar);
                }}
                type="button"
                className="w-[37px] h-[37px] rounded-full bg-[--bg-white] p-[3px] shadow-md flex justify-center items-center"
              >
                <Image src={avrat} width={0} height={0} alt="" />
              </button>
              {avtar && <AvtarDropdown setAvtar={setAvtar} avtar={avtar} />}
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Header;
