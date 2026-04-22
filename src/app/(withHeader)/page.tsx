"use client";
import Image from "next/image";
import { useFormState } from "react-dom";
import comingsoon from "@/img/comingsoon.svg";
import Maincontent from "../maincontent";
import DashboardPage from "./dashboard/page";

function StatefulForm({}) {
  return (
    <Maincontent>
      <DashboardPage />
      {/* <div className="flex justify-center items-center px-4 py-5 h-full">
        <div className="bg-[--bg-white] shadow-lg">
          <Image
            src={comingsoon}
            width={0}
            height={0}
            alt=""
            className="max-w-[500px] w-full"
            
          />
        </div>
      </div> */}
    </Maincontent>
  );
}
export default StatefulForm;
