"use client";
import Maincontent from "@/app/maincontent";
import { handelToggel } from "@/component/aipcalls/Submit";
import Breadcurm from "@/component/Breadcurm";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import Switchbutton from "@/component/Switchbutton";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import TableRows from "@/component/table/TableRows";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetData from "@/lib/hooks/useGetData";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaGripLines } from "react-icons/fa6";
import CategoryChrageModel from "./CategoryChrageModel";
import { Globalcontext } from "@/global/GlobalContext";
import { RiEdit2Fill } from "react-icons/ri";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import { handleExportApi } from "@/apiSection/master/serviceProviderApi";
import ImportServiceProviderModal from "../../master/service_providers/ImportServiceProviderModal";

const SubServicesById = () => {
  const params = useParams();
  console.log("params::: ", params);
  const router = useRouter();

  const [optionSelect, setOptionSelect] = useState("select...");
  const [hsnId, setHsnId] = useState(0);
  const [hsnItem, setHsnItem] = useState({});
  const [updateHsn, setUpdateHsn] = useState(false);
  const [isTableConfiged, setIsTableConfiged] = useState(false);
  const [importModal, setImportModal] = useState(false);

  const {
    data: subServiceData,
    setData,
    tableLoader,
    page_size,
    setPage_size,
    pageNumber,
    setPageNumber,
    setTableSearch,
    totalItems,
    totalPages,
    dataSize,
  }: any = useGetDataWithPage({
    url: "control_panel/sub/ServiceProvider/",
    payload: {
      sp_id: `${params.subservicesId}`,
    },
    // page_size: page_size,
    // page_number: pageNumber,
    // search: tableSearch.trim(),
    // refresh: pageNumber,
    // re_refresh: pageNumber,
    // serarchvalue: tableSearch,
  });
  console.log("subServiceData::: ", subServiceData);

  const handelTooggel = async (
    id: any,
    isdeactive: any,
    url: any,
    key: any
  ) => {
    const toggelValue = await handelToggel({
      id: id,
      isdeactive: !isdeactive,
      url: url,
      idKey: key,
      extrakey: "sp_id",
      extraValue: `${params.subservicesId}`,
    });
    if (toggelValue) {
      if (toggelValue?.st === true) {
        toast.success(toggelValue?.msg);
        setData((prevData: any) => {
          const updatedResults = prevData?.map((item: any) =>
            item.ss_id === id
              ? { ...item, is_deactive: !item.is_deactive }
              : item
          );

          return updatedResults;
          // return {
          //   ...prevData,
          //   data: {
          //     ...prevData.data,
          //     results: updatedResults,
          //   },
          // };
        });
      } else {
        toast.error(toggelValue?.msg);
      }
    }
  };

  const downloadViaProxy = (fileUrl: string) => {
    const proxyUrl = "/api/proxy-download?url=" + encodeURIComponent(fileUrl);
    const link = document.createElement("a");
    link.href = proxyUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportClick = async (type: "export" | "demo") => {
    const formData = new FormData();
    formData.append("sp_id", `${params.subservicesId}`);

    if (type === "export") {
      formData.append("is_export", "true");
    }

    if (type === "demo") {
      formData.append("is_demo_export", "true");
    }

    const response = await handleExportApi(
      "control_panel/import-export/ServiceProvider/",
      formData
    );
    console.log("response::: ", response);

    if (!response?.st) {
      toast.error(response?.msg || "Export failed");
      return;
    }

    toast.success(
      type === "demo" ? "Demo export successful" : "Export successful"
    );

    if (response?.data?.download_url) {
      downloadViaProxy(response.data.download_url);
    }
  };

  const idParams = ["6", "7"];
  const toggleConfig = !idParams.includes(params.subservicesId as string);

  const hsnHeader = [
    { label: "sr.no", width: "w-[50px]" },
    ...(params.subservicesId !== "74" &&
    params.subservicesId !== "11" &&
    params.subservicesId !== "52"
      ? [{ label: "category name" }]
      : []),

    ...(params.subservicesId === "74"
      ? [
          { label: "payment method" },
          { label: "card type" },
          { label: "card sub type" },
          { label: "card network" },
        ]
      : []),
    ...(params.subservicesId === "11"
      ? [{ label: "category name" }, { label: "operator type" }]
      : []),
    ...(params.subservicesId === "52" ? [{ label: "biller name" }] : []),
    { label: "charges exist" },
    toggleConfig ? { label: "on / off", width: "w-[95px]" } : null,
    { label: "action", width: "w-[50px]" },
  ];

  useEffect(() => {
    if (subServiceData?.data?.is_configed === true) {
      setIsTableConfiged(true);
    }
  }, [subServiceData]);

  return (
    <>
      {importModal && (
        <ImportServiceProviderModal
          modal={importModal}
          setModal={setImportModal}
          importUrl="control_panel/ServiceProvider/import/" // API URL
        />
      )}
      <CategoryChrageModel
        model={updateHsn}
        setModel={setUpdateHsn}
        categoryId={hsnId}
        hsnItem={hsnItem}
        isTableConfiged={isTableConfiged}
      />
      <Maincontent>
        <Breadcurm
          title="Sub Services"
          mainlink="Sub Services / "
          thirdlink
          clearbtn="cancel"
          importbtn="Import"
          exportbtn="Export"
          demoexportbtn="Demo Export"
          handleImportClick={() => setImportModal(true)}
          handleExportClick={() => handleExportClick("export")}
          handleDemoExportClick={() => handleExportClick("demo")}
          handleClear={() => router.push(`/master/service_providers`)}
        />
        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          setOptionSelect={setOptionSelect}
          optionSelect={optionSelect}
          setTableSearch={setTableSearch}
        />
        <WithoutTabTableRes>
          <TableWrapper
            loader={tableLoader}
            Header={hsnHeader as headerProps[]}
            dataLength={dataSize}
          >
            {subServiceData?.map((item: any, index: number) => (
              <tr key={index} className="!border-b border-[--border]">
                <th className="tblheader">
                  <input
                    id="default-checkbox"
                    type="checkbox"
                    value=""
                    className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                  />
                </th>
                {[
                  item.custom_index,
                  ...(params.subservicesId !== "74" &&
                  params.subservicesId !== "11" &&
                  params.subservicesId !== "52"
                    ? [item.sp_name]
                    : []),
                  ...(params.subservicesId === "74"
                    ? [
                        item?.identifier_json?.payment_method,
                        item?.identifier_json?.card_type,
                        item?.identifier_json?.card_sub_type,
                        item?.identifier_json?.card_network,
                      ]
                    : []),
                  ...(params.subservicesId === "11"
                    ? [
                        item?.identifier_json?.ss_name,
                        item?.identifier_json?.operator_type,
                      ]
                    : []),
                  ...(params.subservicesId === "52"
                    ? [item?.identifier_json?.biller_name]
                    : []),
                  item.charges_existing ? (
                    <p
                      key={item.custom_index}
                      className="uppercase text-green-500"
                    >
                      true
                    </p>
                  ) : (
                    <p
                      key={item.custom_index}
                      className="uppercase text-red-500"
                    >
                      false
                    </p>
                  ),
                  toggleConfig ? (
                    <div
                      className="flex justify-center items-center"
                      key={item.ss_id}
                      onClick={() => !item.is_deactive}
                    >
                      <Switchbutton
                        id={item.ss_id || item.operator_id}
                        isdeactive={item.is_deactive}
                        toggelclick={() =>
                          handelTooggel(
                            item.ss_id,
                            item.is_deactive,
                            "control_panel/ServiceProvider/",
                            "ss_id"
                          )
                        }
                      />
                    </div>
                  ) : (
                    <div>
                      <p className="opacity-0"></p>
                    </div>
                  ),
                  <div
                    className="flex justify-center items-center "
                    key={item.custom_index}
                  >
                    <RiEdit2Fill
                      className={`text-font16 cursor-pointer text-[--green]`}
                      onClick={() => {
                        localStorage.setItem("subService", "true");
                        localStorage.setItem(
                          "identifierId",
                          item?.identifier_id as string
                        );
                        router.push(`/master/service_providers/${item.sp_id}`);
                      }}
                    />
                  </div>,
                  // <div
                  //   className="cursor-pointer relative flex justify-center"
                  //   key={item.ss_id}
                  //   onClick={() => {
                  //     setActionDorpDown(item.ss_id || item.operator_id);
                  //     setActionOpen(!actionOpen);
                  //     localStorage.setItem(
                  //       "service_id",
                  //       `${params.subservicesId}`
                  //     );
                  //   }}
                  // >
                  //   <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                  //   {(actionDropDown === item.ss_id ||
                  //     actionDropDown === item.operator_id) &&
                  //     actionOpen && (
                  //       <ActionDropDown
                  //         setActionDorpDown={setActionDorpDown}
                  //         actionDropDown={actionDropDown}
                  //         setUpdateModal={setUpdateHsn}
                  //         updateModal={updateHsn}
                  //         setId={setHsnId}
                  //         id={item.ss_id || item.operator_id}
                  //         item={item}
                  //         setItem={setHsnItem}
                  //         updateLabel="edit"
                  //       />
                  //     )}
                  // </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={hsnHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            ))}
          </TableWrapper>

          <Pagination
            page_size={dataSize}
            totalcount={totalItems}
            totalPages={totalPages}
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
          />
        </WithoutTabTableRes>
      </Maincontent>
    </>
  );
};

export default SubServicesById;
