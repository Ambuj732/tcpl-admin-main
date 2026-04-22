"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import React, { useEffect, useState } from "react";
import { IoMdArrowDropright } from "react-icons/io";
import Communication from "./communication/page";
import Smtp from "./smtp/page";
import Authenticator from "./authenticator/page";
import Setup from "./rolesetup/page";
import UserSetup from "./usersetup/page";
import SettingSidebar from "./SettingSidebar";
import { usePathname } from "next/navigation";
import SettingHeader from "./SettingHeader";

const range = [
  {
    tag: "Role Setup and Permeation",
    href: "/setting/rolesetup",
    settingsidebarvalue: "rolesetup",
  },
  {
    tag: "User Setup",
    href: "/setting/usersetup",
    settingsidebarvalue: "usersetup",
  },
  {
    tag: "SMTP Mail Configuration",
    href: "/setting/smtp",
    settingsidebarvalue: "smtp",
  },
  {
    tag: "Two-Factor Authentication",
    href: "/setting/authenticator",
    settingsidebarvalue: "authenticator",
  },
  {
    tag: "Communications",
    href: "/setting/communication",
    settingsidebarvalue: "communication",
  },
  // {
  //   tag: "doucument list",
  //   href: "/setting/documentgroup",
  //   settingsidebarvalue: "documentgroup",
  // },
];

function Setting({ children }: any) {
  const pathname = usePathname();

  let newTag: any = range.filter((ele: any) => ele.href === pathname);
  return (
    <Maincontent>
      <SettingHeader
        title="Setting"
        mainlink="Setting / "
        thirdlink={`${newTag[0]?.tag}`}
      />
      <div className="w-full h-full">
        <div className="relative flex h-[calc(100%-40px)]">
          <SettingSidebar sidebararray={range} />
          {children}
          {/* {activeSettingSidebar === "rolesetup" && <Setup />}
          {activeSettingSidebar === "usersetup" && <UserSetup />}
          {activeSettingSidebar === "smtp" && <Smtp />}
          {activeSettingSidebar === "twofactor" && <Authenticator />}
          {activeSettingSidebar === "Communications" && <Communication />} */}
        </div>
      </div>
    </Maincontent>
  );
}

export default Setting;
