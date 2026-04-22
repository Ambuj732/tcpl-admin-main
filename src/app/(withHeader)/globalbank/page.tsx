"use client";
import React from "react";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import { useState } from "react";
import GlobalBankModal from "./GlobalBankModal";
import Sorting from "@/component/sorting/shorting";
import useGetData from "@/lib/hooks/useGetData";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import TableWrapper from "@/component/table/TableBodyWrapper";
import { FaGripLines } from "react-icons/fa6";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import TableRows from "@/component/table/TableRows";
import Pagination from "@/component/Pagination";
import Switchbutton from "@/component/Switchbutton";
import toast from "react-hot-toast";
import { handelToggel } from "@/component/aipcalls/Submit";
import InportModal from "./InportModal";
import ExportModal from "./ExportModal";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const GlobalBankHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "Bank Name" },
  { label: "bank short name" },
  { label: "bank ifsc" },
  { label: "dmt fino id" },
  { label: "dmt nsdl id" },
  { label: "dmt airtel id" },
  { label: "fd request", width: "w-[50px]" },
  { label: "cf", width: "w-[50px]" },
  { label: "on / off", width: "w-[50px]" },
  { label: "action", width: "w-[50px]" },
];

const GlobalBankPage = () => {
  // const [page_size, setPage_size] = useState(20);
  // const [tableSearch, setTableSearch] = useState("");
  // const [pageNumber, setPageNumber] = useState(1);
  const [globalBankModal, setGlobalBankModal] = useState(false);
  const [globalBankUpdateItem, setGlobalBankUpdateItem] = useState({});
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const [importModal, setImportModal] = useState(false);
  const [exportModal, setExportModal] = useState(false);

  const handleTabClick = () => {
    setGlobalBankModal(true);
  };

  const {
    data: globalbankData,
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
    url: "control_panel/global-bank/bank/",
    // payload: {
    //   page_size: page_size,
    //   page_number: pageNumber,
    //   search: tableSearch.trim(),
    // },
    // refresh: pageNumber,
    // serarchvalue: tableSearch,
  });

  const handelTooggel = async (
    id: any,
    isdeactive: any,
    url: any,
    key: any,
    extrakey?: any,
    extraValue?: any
  ) => {
    const toggelValue = await handelToggel({
      id: id,
      isdeactive: !isdeactive,
      url: url,
      idKey: key,
      extrakey: extrakey,
      extraValue: extraValue,
    });
    if (toggelValue) {
      if (toggelValue?.st === true) {
        toast.success(toggelValue?.msg);
        setData((prevData: any) => {
          const updatedResults = prevData?.map((item: any) =>
            item.gb_id === id
              ? {
                  ...item,
                  ...(extrakey && extraValue
                    ? { [extrakey]: !item[extrakey] }
                    : { is_deactive: !item.is_deactive }),
                }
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
      } else if (toggelValue?.st === "fail") {
        toast.error(toggelValue?.msg);
        // setAlertModel(true);
        // setAlertMessage(toggelValue?.msg);
      }
    }
  };

  return (
    <>
      {importModal && (
        <InportModal modal={importModal} setModal={setImportModal} />
      )}
      {exportModal && (
        <ExportModal modal={exportModal} setModal={setExportModal} />
      )}
      {globalBankModal && (
        <GlobalBankModal
          modal={globalBankModal}
          setModal={setGlobalBankModal}
          globalBankUpdateItem={globalBankUpdateItem}
          setGlobalBankUpdateItem={setGlobalBankUpdateItem}
        />
      )}
      <Maincontent>
        {" "}
        <Breadcurm
          title="Global Bank"
          mainlink="Global Bank / "
          thirdlink="Global Bank"
          addbtn="Add Global Bank"
          handleTabClick={handleTabClick}
        />
        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          // tableSearch={tableSearch}
          setTableSearch={setTableSearch}
        >
          <div className="flex gap-2">
            <button
              type="button"
              className="relative w-[70px] py-[6px] border border-[--border] rounded-[4px] cursor-pointer text-font14"
              onClick={() => {
                setImportModal(true);
              }}
            >
              <p className="font-medium text-fontSize14 text-textColor uppercase">
                Import
              </p>
            </button>
            <button
              type="button"
              className="relative w-[70px] py-[6px] border border-[--border] rounded-[4px] cursor-pointer text-font14"
              onClick={() => {
                setExportModal(true);
              }}
            >
              <p className="font-medium text-fontSize14 text-textColor uppercase">
                Export
              </p>
            </button>
          </div>
        </Sorting>
        <WithoutTabTableRes>
          <TableWrapper
            loader={tableLoader}
            Header={GlobalBankHeader as any}
            dataLength={dataSize}
          >
            {globalbankData?.map((item: any, index: number) => {
              return (
                <tr
                  key={index}
                  className="!border-b !border-[--border] hover:bg-[--background]"
                >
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
                    item.bank_name,
                    item?.bank_short_name,
                    item?.bank_global_ifsc,
                    item?.dmt_fino_id,
                    item?.dmt_nsdl_id,
                    item?.dmt_airtel_id,
                    <div
                      className="flex justify-center items-center"
                      key={item.banner_id}
                      onClick={() => !item.is_deactive}
                    >
                      <Switchbutton
                        id={item.banner_id}
                        isdeactive={!item?.fd_request}
                        toggelclick={() =>
                          handelTooggel(
                            item.gb_id,
                            item.is_deactive,
                            "control_panel/global-bank/bank/",
                            "gb_id",
                            "fd_request",
                            "fd_request"
                          )
                        }
                      />
                    </div>,
                    <div
                      className="flex justify-center items-center"
                      key={item.banner_id}
                      onClick={() => !item.cf_payout}
                    >
                      <Switchbutton
                        id={item.banner_id}
                        isdeactive={!item?.cf_payout}
                        toggelclick={() =>
                          handelTooggel(
                            item.gb_id,
                            item.is_deactive,
                            "control_panel/global-bank/bank/",
                            "gb_id",
                            "cf_payout",
                            "cf_payout"
                          )
                        }
                      />
                    </div>,
                    <div
                      className="flex justify-center items-center"
                      key={item.banner_id}
                      onClick={() => !item.is_deactive}
                    >
                      <Switchbutton
                        id={item.banner_id}
                        isdeactive={!item?.is_deactive}
                        toggelclick={() =>
                          handelTooggel(
                            item.gb_id,
                            item.is_deactive,
                            "control_panel/global-bank/bank/",
                            "gb_id"
                          )
                        }
                      />
                    </div>,
                    <div
                      className="cursor-pointer relative flex justify-center"
                      key={item.custom_index}
                      onClick={() => {
                        setActionDorpDown(item.gb_id);
                        setActionOpen(!actionOpen);
                      }}
                    >
                      <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />

                      {actionDropDown === item.gb_id && actionOpen && (
                        <ActionDropDown
                          setActionDorpDown={setActionDorpDown}
                          actionDropDown={actionDropDown}
                          setUpdateModal={setGlobalBankModal}
                          updateModal={globalBankModal}
                          setItem={setGlobalBankUpdateItem}
                          item={item}
                          id={item.gb_id}
                          updateLabel="edit"
                        />
                      )}
                    </div>,
                  ].map((cell, cellIndex) => (
                    <TableRows
                      key={cellIndex}
                      cell={cell}
                      thIndex={cellIndex}
                      totalHeaders={GlobalBankHeader.length}
                      action={true}
                    />
                  ))}
                </tr>
              );
            })}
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

export default GlobalBankPage;
