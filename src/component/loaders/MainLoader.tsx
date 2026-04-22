import Image from "next/image";
import React from "react";
import mainloader from "@/img/tcplMainLoader.gif";

function MainLoader() {
  return (
    <>
      <div className="flex items-center justify-center w-full h-full">
        <Image
          src={mainloader}
          alt=""
          width={100}
          height={100}
          className="w-[40px] h-[40px]"
        />
      </div>
    </>
  );
}

export default MainLoader;
