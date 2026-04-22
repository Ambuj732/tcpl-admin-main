import Sorting from "@/component/sorting/shorting";
import StatusButton from "@/component/Status";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import Image from "next/image";
import React, { useState } from "react";
import comingsoon from "@/img/comingsoon.svg";
function Activities() {
  const [page_size, setPage_size] = useState(20);
  const [optionSelect, setOptionSelect] = useState("select...");
  return (
    <div className="flex justify-center items-center px-4 py-5 h-full">
      <div className="bg-[--bg-white] shadow-lg">
        <Image
          src={comingsoon}
          width={0}
          height={0}
          alt=""
          className="max-w-[500px] w-full"
        />
      </div>
    </div>
    // <div className="w-full">
    //   <Sorting
    //     page_size={page_size}
    //     setPage_size={setPage_size}
    //     setOptionSelect={setOptionSelect}
    //     optionSelect={optionSelect}
    //   />
    //   <WithoutTabTableRes>
    //     <table className="w-full border-collapse border-s-0 border-e-0">
    //       <thead className="bg-[--background] sticky top-0 z-[1]">
    //         <tr>
    //           <th className="tblheader w-[60px]">
    //             <input
    //               id="default-checkbox"
    //               type="checkbox"
    //               value=""
    //               className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
    //             />
    //           </th>
    //           <th className="tblheader text-left">Date</th>
    //           <th className="tblheader text-left">Time</th>
    //           <th className="tblheader text-left ">Activity Type</th>
    //           <th className="tblheader text-left ">Admin action</th>
    //           <th className="tblheader text-left ">Description</th>

    //           <th className="tblheader text-center ">Action</th>
    //         </tr>
    //       </thead>
    //       <tbody>
    //         <tr>
    //           <th className="tblheader">
    //             <input
    //               id="default-checkbox"
    //               type="checkbox"
    //               value=""
    //               className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
    //             />
    //           </th>
    //           <td className="tblbody text-left">01-07-2024</td>
    //           <td className="tblbody text-left">9:00 AM </td>
    //           <td className="tblbody text-left">User Management</td>
    //           <td className="tblbody text-left">Change</td>
    //           <td className="tblbody text-left">
    //             Your resource to discover and connect.
    //           </td>

    //           <td className="tblbody text-center w-[70px]"></td>
    //         </tr>
    //       </tbody>
    //     </table>
    //   </WithoutTabTableRes>
    // </div>
  );
}

export default Activities;
