import Image from "next/image";
import React from "react";
import RetailerLogo from "@/img/logo.svg";
import UnderMaintenance from "@/img/bro.svg";

const ServiceUnderMaintenance = () => {
  return (
    <>
      <div className="bg-lightBlue/30 h-dvh w-full p-4">
        <div className=" h-full w-full bg-white rounded-[2px] p-4">
          <Image
            src={RetailerLogo}
            alt=""
            width={1000}
            height={1000}
            className="w-[250px] h-[70px]"
          />
          <div className="flex flex-col justify-center items-center h-[calc(100%-80px)] w-full">
            <div className="p-4">
              <Image
                src={UnderMaintenance}
                alt=""
                width={100}
                height={100}
                className="w-[500px] max-h-[350px] text-[--text-color] shadow-lg"
              />
            </div>
            <h1 className="text-[36px] font-bold text-[--text-color] capitalize">
              System Under Maintenance.
            </h1>
            <h1 className="text-[16px] font-semibold text-[--text-color] capitalize ">
              Maintenance in progress. We’re working to improve your experience.
              Please try again after 4 PM.
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceUnderMaintenance;
