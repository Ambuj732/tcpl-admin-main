"use client";
import React, { useState } from "react";
import StatusButton from "@/component/Status";
import Image from "next/image";
import Switchbutton from "@/component/Switchbutton";
import TableHeader from "@/component/table/TableHeader";
import useGetData from "@/lib/hooks/useGetData";
import { FaGripLines } from "react-icons/fa";
import TableRows from "@/component/table/TableRows";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import { Globalcontext } from "@/global/GlobalContext";
import TableResponsive from "@/component/table/TableResponsive";
import MainLoader from "@/component/loaders/MainLoader";
import Pagination from "@/component/Pagination";
import toast from "react-hot-toast";
import { handelToggel } from "@/component/aipcalls/Submit";
import NoData from "@/component/nodata/NoData";
import ToogelAlertModel from "@/component/toggel/ToogelAlertModel";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const paertnerHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "Logo" },
  { label: "Partner Name" },
  { label: "Description" },
  // { label: "Status", width: "w-[130px]" },
  { label: "on / off", width: "w-[95px]" },
  { label: "action", width: "w-[50px]" },
];
function Partner({
  page_size,
  updatePartner,
  setUpdatePartener,
  setPartnerItem,
  setPartnerId,
  tableSearch,
  partnerId,
}: any) {
  // const [pageNumber, setPageNumber] = useState(1);
  const [actionDropDown, setActionDorpDown] = useState(0);
  const { setReload, loading } = Globalcontext();
  const [alertModel, setAlertModel] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [actionOpen, setActionOpen] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);

  const {
    data: partnerData,
    setData,
    tableLoader,
    // page_size,
    setPage_size,
    pageNumber,
    setPageNumber,
    setTableSearch,
    totalItems,
    totalPages,
    dataSize,
  }: any = useGetDataWithPage({
    url: "web_portal/partner/",
    payload: {
      page_size: page_size,
      // page_number: pageNumber,
      search: tableSearch.trim(),
      // purchase_id: searchedId,
    },
    refresh: page_size,
    serarchvalue: tableSearch,
  });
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
    });
    if (toggelValue) {
      if (toggelValue?.st === true) {
        toast.success(toggelValue?.msg);
        setData((prevData: any) => {
          const updatedResults = prevData?.map((item: any) =>
            item.partner_id === id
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
      } else if (toggelValue?.st === "fail") {
        setAlertModel(true);
        setAlertMessage(toggelValue?.msg);
      }
    }
  };
  return (
    <>
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={partnerId}
        deleteUrl="web_portal/partner/"
        idKey="partner_id"
      />
      {alertModel && (
        <ToogelAlertModel
          deactiveMsg={
            partnerData?.filter((e: any) => e.is_deactive !== true).length === 1
              ? "dectivation failed!"
              : ""
          }
          setAlertModel={setAlertModel}
          aleertModel={alertModel}
          alertMessage={alertMessage}
        />
      )}
      <TableResponsive>
        <TableWrapper
          loader={tableLoader}
          Header={paertnerHeader as headerProps[]}
          dataLength={dataSize}
        >
          {partnerData?.map((item: any, index: number) => (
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
                item.partner_id,
                <div className=" flex justify-start" key={item.partner_id}>
                  <Image
                    src={`${item.logo}`}
                    width={100}
                    height={100}
                    alt=""
                    className="w-[100px] max-h-[30px]"
                  />
                </div>,
                item.partner_name,
                item?.description?.length > 60
                  ? item.description.slice(0, 60) + "..."
                  : item.description,
                // <StatusButton
                //   statusbar={item.status
                //     .replace(/\s+/g, "")
                //     .toUpperCase()}
                //   key={item.partner_id}
                // />,
                <div
                  className="flex justify-center items-center"
                  key={item.partner_id}
                >
                  <Switchbutton
                    id={item.partner_id}
                    isdeactive={item.is_deactive}
                    toggelclick={() =>
                      handelTooggel(
                        item.partner_id,
                        item.is_deactive,
                        "web_portal/partner/",
                        "partner_id"
                      )
                    }
                  />
                </div>,

                <div
                  className="cursor-pointer relative flex justify-center"
                  key={item.partner_id}
                  onClick={() => {
                    setActionDorpDown(item.partner_id);
                    setActionOpen(!actionOpen);
                  }}
                >
                  <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                  {actionDropDown === item.partner_id && actionOpen && (
                    <ActionDropDown
                      setActionDorpDown={setActionDorpDown}
                      actionDropDown={actionDropDown}
                      setUpdateModal={setUpdatePartener}
                      updateModal={updatePartner}
                      setId={setPartnerId}
                      id={item.partner_id}
                      item={item}
                      setItem={setPartnerItem}
                      updateLabel="edit"
                      deleteLabel="delete"
                      setDeleteModel={setDeleteModel}
                      deleteModel={deleteModel}
                      deleteUrl="web_portal/partner/"
                      idKey="partner_id"
                    />
                  )}
                </div>,
              ].map((cell, cellIndex) => (
                <TableRows
                  key={cellIndex}
                  cell={cell}
                  thIndex={cellIndex}
                  totalHeaders={paertnerHeader.length}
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
      </TableResponsive>
    </>
  );
}

export default Partner;

{
  /* {tableLoader ? (
  <MainLoader />
) : (
  <>
    <>
      <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-44px)] w-full">
        <table className="w-full ">
          <thead
            className="bg-[--background] sticky top-0 "
            style={{ zIndex: 1 }}
          >
            <tr className="border-b border-[--border]">
              <th className="tblheader w-[30px]">
                <input
                  id="default-checkbox"
                  type="checkbox"
                  value=""
                  className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                />
              </th>
              {paertnerHeader.map((value, thIndex) => (
                <TableHeader
                  value={value}
                  key={thIndex}
                  thIndex={thIndex}
                  totalHeaders={paertnerHeader.length}
                  action={true}
                />
              ))}
            </tr>
          </thead>
          {partnerData?.data?.results?.length > 0 ? (
            <tbody>
              {partnerData?.data?.results?.map(
                (item: any, index: number) => (
                  <tr
                    key={index}
                    className="border-b border-[--border]"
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
                      item.partner_id,
                      <div
                        className=" flex justify-start"
                        key={item.partner_id}
                      >
                        <Image
                          src={`${item.logo}`}
                          width={100}
                          height={100}
                          alt=""
                          className="w-[100px] max-h-[30px]"
                        />
                      </div>,
                      item.partner_name,
                      item?.description?.length > 60
                        ? item.description.slice(0, 60) + "..."
                        : item.description,
                      // <StatusButton
                      //   statusbar={item.status
                      //     .replace(/\s+/g, "")
                      //     .toUpperCase()}
                      //   key={item.partner_id}
                      // />,
                      <div
                        className="flex justify-center items-center"
                        key={item.partner_id}
                      >
                        <Switchbutton
                          id={item.partner_id}
                          isdeactive={item.is_deactive}
                          toggelclick={() =>
                            handelTooggel(
                              item.partner_id,
                              item.is_deactive,
                              "web_portal/partner/",
                              "partner_id"
                            )
                          }
                        />
                      </div>,

                      <div
                        className="cursor-pointer relative flex justify-center"
                        key={item.partner_id}
                        onClick={() => {
                          setActionDorpDown(item.partner_id);
                          setActionOpen(!actionOpen);
                        }}
                      >
                        
                        <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                        {actionDropDown === item.partner_id &&
                          actionOpen && (
                            <ActionDropDown
                              setActionDorpDown={setActionDorpDown}
                              actionDropDown={actionDropDown}
                              setUpdateModal={setUpdatePartener}
                              updateModal={updatePartner}
                              setId={setPartnerId}
                              id={item.partner_id}
                              item={item}
                              setItem={setPartnerItem}
                              updateLabel="edit"
                              deleteLabel="delete"
                              setDeleteModel={setDeleteModel}
                              deleteModel={deleteModel}
                              deleteUrl="web_portal/partner/"
                              idKey="partner_id"
                            />
                          )}
                      </div>,
                    ].map((cell, cellIndex) => (
                      <TableRows
                        key={cellIndex}
                        cell={cell}
                        thIndex={cellIndex}
                        totalHeaders={paertnerHeader.length}
                        action={true}
                      />
                    ))}
                  </tr>
                )
              )}
            </tbody>
          ) : (
            <tbody className="fixed top-[45%] w-full flex justify-center   ">
              <tr>
                <td
                  colSpan={paertnerHeader.length + 1}
                  className="text-center "
                >
                  <NoData />
                </td>
              </tr>
            </tbody>
          )}
        </table>
      </div>
    </>
  </>
)} */
}
