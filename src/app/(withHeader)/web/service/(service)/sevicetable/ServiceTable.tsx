import MainLoader from "@/component/loaders/MainLoader";
import NoData from "@/component/nodata/NoData";
import ServicesCard from "@/component/ServicesCard";
import { Globalcontext } from "@/global/GlobalContext";
import useGetData from "@/lib/hooks/useGetData";
import { Divider } from "@prismane/core";
import React, { useState } from "react";

function ServiceTable() {
  const { loading } = Globalcontext();
  const {
    data: services,
    setData,
    tableLoader,
  }: any = useGetData({
    url: "web_portal/service/",
    payload: {
      page_size: 20,
      page_number: 1,
    },
  });
  return (
    <div className="w-full overflow-y-auto horizontal-scroll  h-[calc(100%-88px)]">
      {tableLoader ? (
        <MainLoader />
      ) : (
        <div className="w-full p-3 h-full">
          <div className="w-full relative h-full">
            {services?.data?.results?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 ">
                {services?.data?.results?.map((item: any, index: number) => (
                  <div key={index}>
                    <ServicesCard
                      id={item.service_id}
                      image={item.image}
                      title={item.title}
                      details={item.description}
                      isdeactive={item.is_deactive}
                      setData={setData}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex justify-center items-center h-full w-full">
                {" "}
                <NoData />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ServiceTable;
