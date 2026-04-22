"use client";
import React from "react";
import Header from "./header/Header";
import { Globalcontext } from "@/global/GlobalContext";
import ServerHeader from "./header/page.tsx";

function Contentarea({ children, fetchHeader }: any) {
  const { hide } = Globalcontext();
  return (
    <div
      className={`flex-grow w-full ${
        hide
          ? "lg:ml-[185px] lg:max-w-[calc(100%-185px)]"
          : "lg:ml-[60px] lg:max-w-[calc(100%-60px)]"
      }`}
    >
      <Header getData={fetchHeader} />
      <div className="mt-[55px] h-full relative">{children}</div>
    </div>
  );
}

export default Contentarea;
