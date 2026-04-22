import Image from "next/image";
import React from "react";
import NoDataFoundImg from "@/img/nodata.svg";
const NoDataFound = () => {
  return (
    <>
      <div className="w-full flex justify-center items-center fixed top-[50%] ">
        <div className="flex items-center justify-center w-full">
          <Image
            src={NoDataFoundImg}
            alt=""
            width={0}
            height={0}
            className="max-w-[200px] w-full"
          />
        </div>
      </div>

      {/* <tbody className="h-full w-full "> */}
      {/* <tr className="">
        <td colSpan={15} className=""> */}
      {/* </td>
      </tr> */}
      {/* </tbody> */}
    </>
  );
};

export default NoDataFound;
