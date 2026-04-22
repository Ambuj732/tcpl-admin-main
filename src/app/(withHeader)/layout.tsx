"use server";
import Contentarea from "@/component/Contentarea";
import React, { Children, ReactNode, useState } from "react";
import Sidebar from "@/component/sidebar/Sidebar";
import { Globalcontext } from "@/global/GlobalContext";
import CopyRight from "@/component/CopyRight";
import { handelGetAboutUs } from "@/component/aipcalls/Submit";

interface TemplateProps {
  children: ReactNode;
}

async function Template({ children }: TemplateProps) {
  const fetchHeader = await handelGetAboutUs({
    geturl: "web_portal/custom_user/",
  });
  return (
    // <div className=" h-dvh">
    //   <div className="flex bg-[--background] w-full fixed h-full">
    //     <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
    //     <Contentarea sidebar={sidebar} setSidebar={setSidebar}>
    //       {children}
    //     </Contentarea>

    //   </div>
    // </div>
    <div className="h-dvh flex fixed w-full bg-[--background]">
      {/* <div
        className={` ${
          hide ? "max-w-[185px] w-full" : "max-w-[60px]"
        } hidden bg-[--background] fixed z-[2] h-[100%] border-e-[1px] border-[--border]  lg:block `}
      > */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      {/* </div> */}
      {/* <div className="h-full w-full"> */}
      <Contentarea fetchHeader={fetchHeader?.data} className="h-dvh">
        {children}
      </Contentarea>
      <CopyRight />
      {/* </div> */}
    </div>
  );
}

export default Template;
