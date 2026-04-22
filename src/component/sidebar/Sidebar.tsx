"use client";
import Image from "next/image";
import Link from "next/link";
import React, { startTransition, useState } from "react";
import dashboardimg from "@/img/dashboard.svg";
import webimg from "@/img/web.svg";
import Masterimg from "@/img/master.svg";
import Stock from "@/img/stock.svg";
import expense from "@/img/expense.svg";
import AdminImg from "@/img/admin.svg";
import card from "@/img/card.svg";
import report from "@/img/report.svg";
import reward from "@/img/reward.svg";
import setting from "@/img/setting.svg";
import logo from "@/img/logo.svg";
import smalllogo from "@/img/small-logo.svg";
import { Globalcontext } from "@/global/GlobalContext";
import { RxCross2 } from "react-icons/rx";
import { Mainmenu } from "./Sidebar_part";
import { TbDeviceImacCode } from "react-icons/tb";
import {
  master,
  Web,
  stock,
  deposites,
  Utility,
  odSystem,
} from "@/lib/staticData/SidebarSubData";
import { IoMdArrowBack } from "react-icons/io";
import { GrFormNextLink } from "react-icons/gr";
import { useMediaQuery } from "usehooks-ts";
import { PiBankFill } from "react-icons/pi";

function Sidebar() {
  const [submenu, setSubmenu] = useState("");
  const { hide, setHide, setMobileSidebar } = Globalcontext();

  const isLargeScreen = useMediaQuery("(max-width: 1024px)");

  if (isLargeScreen) {
    setHide(true);
  }

  return (
    <div
      className={` ${
        hide ? "max-w-[210px] lg:max-w-[185px] w-full" : "max-w-[60px]"
      }  bg-[--bg-white] fixed z-[2] h-[100%] border-e-[1px] border-[--border] `}
    >
      <div className="w-full relative h-full pt-10 lg:pt-0 py-3 lg:py-0 ">
        <ul className="m-0 p-0">
          {/* sidebar logo */}
          <li className=" pt-1 h-[65px] lg:flex items-center px-2 hidden">
            <Link
              href=""
              className="lg:flex  lg:justify-start items-center relative"
              onClick={() => setHide(!hide)}
            >
              {hide ? (
                <Image
                  src={logo}
                  width={130}
                  height={60}
                  alt=""
                  className="transition-all duration-200 ease-in-out px-4 lg:px-2 pb-[6px]"
                />
              ) : (
                <Image
                  src={smalllogo}
                  width={130}
                  height={80}
                  alt=""
                  className="transition-all duration-200 ease-in-out p-0"
                />
              )}
            </Link>
          </li>
          <Mainmenu
            label="dashboard"
            href="/"
            img={
              <Image src={dashboardimg} width={0} height={0} alt="dashbord" />
            }
            setSubmenu={setSubmenu}
            submenu={submenu}
          />
          <Mainmenu
            label="web"
            img={<Image src={webimg} width={0} height={0} alt="web" />}
            subdata={Web}
            setSubmenu={setSubmenu}
            submenu={submenu}
          />
          <Mainmenu
            label="master"
            img={<Image src={Masterimg} width={0} height={0} alt="master" />}
            subdata={master}
            setSubmenu={setSubmenu}
            submenu={submenu}
          />
          {/*// !!==================== do not remove this code ================================         */}
          {/* <Mainmenu
            label="expense"
            href="/expense"
            img={<Image src={expense} width={0} height={0} alt="expense" />}
            setSubmenu={setSubmenu}
            submenu={submenu}
          /> */}
          {/*// !!==================== do not remove this code ================================         */}
          <Mainmenu
            label="admin"
            href="/admin"
            img={<Image src={AdminImg} width={0} height={0} alt="AdminImg" />}
            setSubmenu={setSubmenu}
            submenu={submenu}
          />
          {/*// !!==================== do not remove this code ================================         */}
          <Mainmenu
            label="stock"
            img={<Image src={Stock} width={0} height={0} alt="" />}
            subdata={stock}
            setSubmenu={setSubmenu}
            submenu={submenu}
          />
          {/* <Mainmenu
            label="setting"
            href="/setting/rolesetup"
            img={<Image src={setting} width={0} height={0} alt="setting" />}
            setSubmenu={setSubmenu}
            submenu={submenu}
          /> */}
          {/*// !!==================== do not remove this code ================================         */}
          <Mainmenu
            label="deposites management"
            img={<Image src={expense} width={0} height={0} alt="deposits" />}
            subdata={deposites}
            setSubmenu={setSubmenu}
            submenu={submenu}
          />
          <Mainmenu
            label="Other Charges"
            href="/otherCharges"
            img={<Image src={expense} width={0} height={0} alt="deposits" />}
            setSubmenu={setSubmenu}
            submenu={submenu}
          />
          <Mainmenu
            label="global bank"
            href="/globalbank"
            img={<PiBankFill className="text-[--green]" size={20} />}
            setSubmenu={setSubmenu}
            submenu={submenu}
          />
          <Mainmenu
            label="utility"
            img={<Image src={webimg} width={0} height={0} alt="Utility" />}
            subdata={Utility}
            setSubmenu={setSubmenu}
            submenu={submenu}
          />
          <Mainmenu
            label="Dispute management"
            href="/dispute"
            img={<Image src={AdminImg} width={0} height={0} alt="AdminImg" />}
            setSubmenu={setSubmenu}
            submenu={submenu}
          />
          <Mainmenu
            label="od system"
            img={<Image src={Masterimg} width={0} height={0} alt="od system" />}
            subdata={odSystem}
            setSubmenu={setSubmenu}
            submenu={submenu}
          />
        </ul>
        <button
          type="button"
          className="w-[40px] p-1 h-[40px] rounded-s-md lg:flex justify-center items-center border-[--border] border absolute right-0 bottom-[56px] border-e-0 group shadow-md hidden "
          onClick={() => {
            setHide(!hide);
          }}
        >
          <div className="bg-[--green] rounded-sm p-1 group-hover:bg-[--text-color] transition-all ease-in">
            {hide ? (
              <IoMdArrowBack className="text-[--bg-white]" />
            ) : (
              <GrFormNextLink className="text-[--bg-white]" />
            )}
          </div>
        </button>
        {/* cross button for mobile */}
        <div
          className="absolute top-[0px] right-[0px] bg-[--green] w-[32px] h-[32px] flex  justify-center items-center lg:hidden"
          onClick={() => startTransition(() => setMobileSidebar(false))}
        >
          <RxCross2 className="text-[--white] text-font18" />
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
