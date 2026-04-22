"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import StatusButton from "@/component/Status";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import React, { useState } from "react";

function Page() {
  const [page_size, setPage_size] = useState(20);
  const [optionSelect, setOptionSelect] = useState("select...");
  const [serviceModel, setServiceModel] = useState(false);
  const handleTabClick = () => {
    setServiceModel(!serviceModel);
  };
  return (
    <>
      <Maincontent>
        <Breadcurm
          title="Notice"
          mainlink="Masters / Notice"
          urlbtn="Add Notice"
          url="/master/notice/create_notice"
        />
        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          setOptionSelect={setOptionSelect}
          optionSelect={optionSelect}
        />
        <WithoutTabTableRes>
          <table className="w-full border-collapse border-s-0 border-e-0">
            <thead className="bg-[--background] sticky top-0 z-[1]">
              <tr>
                <th className="tblheader w-[60px]">
                  <input
                    id="default-checkbox"
                    type="checkbox"
                    value=""
                    className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                  />
                </th>
                <th className="tblheader w-[70px]">Sr.No.</th>
                <th className="tblheader text-left">Title</th>
                <th className="tblheader text-left ">Description</th>
                <th className="tblheader text-left ">Notice Type</th>
                <th className="tblheader text-left ">Date</th>
                <th className="tblheader text-left ">Expiry Date</th>
                <th className="tblheader text-center ">Status</th>
                <th className="tblheader text-left ">action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th className="tblheader">
                  <input
                    id="default-checkbox"
                    type="checkbox"
                    value=""
                    className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
                  />
                </th>
                <td className="tblbody text-center">01</td>
                <td className="tblbody text-left">Promotion banner</td>
                <td className="tblbody text-left">
                  Your resource to discover and connect.
                </td>
                <td className="tblbody text-left">General </td>
                <td className="tblbody text-left">01-07-2024 </td>
                <td className="tblbody text-left">01-07-2024 </td>
                <td className="tblbody text-center">
                  {/* <StatusButton statusbar="PENDING" /> */}
                </td>
                <td className="tblbody text-center w-[70px]"></td>
              </tr>
            </tbody>
          </table>
        </WithoutTabTableRes>
        {/* <Pagination /> */}
      </Maincontent>
    </>
  );
}

export default Page;
