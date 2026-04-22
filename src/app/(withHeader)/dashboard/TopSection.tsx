import React from "react";
import { PiSwapLight } from "react-icons/pi";
import swap from "@/img/swap.svg";
import send from "@/img/send.svg";
import add from "@/img/addition.svg";
import dash from "@/img/dash-line.png";
import Image from "next/image";
function TopSection() {
  return (
    <div className="w-full mb-5 bg-[#065363] rounded-lg p-4 shadow-lg  ">
      <div className="block md:flex justify-between w-full items-center ">
        <div className="w-full">
          <p className="text-font14 font-normal text-[--bg-white]">
            Transactions
          </p>
          <h1 className="text-font18 md:text-font20 font-medium text-[--bg-white]">
            ₹ 50,546,120
          </h1>
        </div>
        <div className="w-full flex items-center justify-start md:justify-end gap-3 mt-2 md:mt-0">
          <button
            type="button"
            className="bg-[--blue-green] rounded text-font13 md:text-font14 font-medium text-[--bg-white] uppercase px-4 py-[10px] hover:bg-[--green] transition-all ease-in duration-200 flex items-center"
          >
            <Image src={add} width={0} height={0} alt="" className="me-2" />
            add
          </button>
          <button
            type="button"
            className="bg-[--blue-green] rounded text-font13 md:text-font14 font-medium text-[--bg-white] uppercase px-4 py-[10px] hover:bg-[--green] transition-all ease-in duration-200 flex items-center"
          >
            <Image src={send} width={0} height={0} alt="" className="me-2" />
            send
          </button>
          <button
            type="button"
            className="bg-[--blue-green] rounded text-font13 md:text-font14 font-medium text-[--bg-white] uppercase px-4 py-[10px] hover:bg-[--green] transition-all ease-in duration-200 flex items-center"
          >
            <Image src={swap} width={0} height={0} alt="" className="me-2" />
            Request
          </button>
        </div>
      </div>
      <Image
        src={dash}
        width={0}
        height={0}
        alt=""
        className="max-w-[200px] absolute"
      />
    </div>
  );
}

export default TopSection;
