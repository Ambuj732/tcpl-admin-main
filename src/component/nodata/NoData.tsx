import Image from "next/image";
import React from "react";
import nodata from "@/img/nodata.svg";
function NoData() {
  return (
    <div>
      <Image
        src={nodata}
        alt=""
        width={0}
        height={0}
        className="max-w-[200px] w-full"
      />
    </div>
  );
}

export default NoData;
