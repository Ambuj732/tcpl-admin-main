"use client";
import Maincontent from "@/app/maincontent";
import { handelToggel } from "@/component/aipcalls/Submit";
import Breadcurm from "@/component/Breadcurm";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import MainLoader from "@/component/loaders/MainLoader";
import NoData from "@/component/nodata/NoData";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import StatusButton from "@/component/Status";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import TableHeader from "@/component/table/TableHeader";
import TableResponsive from "@/component/table/TableResponsive";
import TableRows from "@/component/table/TableRows";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import { Globalcontext } from "@/global/GlobalContext";
import useGetData from "@/lib/hooks/useGetData";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { FaGripLines } from "react-icons/fa";

const contactEnquiryHeader = [
  { label: "id", width: "w-[1%]" },
  // { label: "Date", width: "150px" },
  // { label: "Time", width: "150px" },
  { label: "Name", width: "150px" },
  { label: "Email ID", width: "150px" },
  { label: "Number", width: "150px" },
  { label: "Subject", width: "150px" },
  { label: "Message" },
  // { label: "Status", width: "w-[130px]" },
  { label: "Action", width: "w-[50px]" },
];

function Page() {
  // const [page_size, setPage_size] = useState(20);
  // const [tableSearch, setTableSearch] = useState("");
  // const [pageNumber, setPageNumber] = useState(1);
  const [optionSelect, setOptionSelect] = useState("select...");
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);
  const [contactId, setContactId] = useState(0);

  const {
    data: contactEnquiry,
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
    url: "web_portal/contact_enquiry/",
    // payload: {
    //   page_size: page_size,
    //   page_number: pageNumber,
    //   search: tableSearch.trim(),
    //   // purchase_id: searchedId,
    // },
    // refresh: pageNumber,
    // serarchvalue: tableSearch,
  });
  // const handelTooggel = async (
  //   id: any,
  //   isdeactive: any,
  //   url: any,
  //   key: any
  // ) => {
  //   const toggelValue = await handelToggel({
  //     id: id,
  //     isdeactive: !isdeactive,
  //     url: url,
  //     key: key,
  //   });
  //   if (toggelValue) {
  //     if (toggelValue?.st === true) {
  //       toast.success(toggelValue?.msg);
  //       setReload(toggelValue);
  //     }
  //   }
  // };
  return (
    <>
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={contactId}
        deleteUrl="control_panel/SaService/"
        idKey="service_id"
      />
      <Maincontent>
        <Breadcurm title="Contact Enquiry" mainlink="web / Contact Enquiry" />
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
            Header={contactEnquiryHeader as headerProps[]}
            dataLength={dataSize}
          >
            {contactEnquiry?.map((item: any, index: number) => (
              <tr className="border-b border-[--border]" key={item.ce_id}>
                <th className="w-[30px]">
                  <input
                    id="default-checkbox"
                    type="checkbox"
                    value=""
                    className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                  />
                </th>
                {[
                  item.ce_id,
                  // item.created_at?.split("T")[0],
                  // item.created_at?.split("T")[1].slice(0, 8),
                  item.ce_name,
                  item.ce_email,
                  item.ce_contact_no,
                  item.ce_subject,
                  item.ce_message,
                  // <StatusButton
                  //   statusbar={item.ce_status
                  //     .replace(/\s+/g, "")
                  //     .toUpperCase()}
                  //   key={item.ce_id}
                  // />,
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.ce_id}
                    onClick={() => {
                      setActionDorpDown(item.ce_id);
                      setActionOpen(!actionOpen);
                    }}
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.ce_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        id={item.ce_id}
                        setId={setContactId}
                        updateUrlLabel="update"
                        updateUrl={`contact/contact_details/${item.ce_id}`}
                        deleteLabel="delete"
                        setDeleteModel={setDeleteModel}
                        deleteModel={deleteModel}
                        deleteUrl="web_portal/contact_enquiry/"
                        idKey="contact_enquiry_id"
                      />
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={contactEnquiryHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            ))}
          </TableWrapper>
          <Pagination
            page_size={page_size}
            totalcount={totalItems}
            totalPages={totalPages}
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
          />
        </WithoutTabTableRes>
      </Maincontent>
    </>
  );
}

export default Page;

{
  /* {tableLoader ? (
  <MainLoader />
) : (
  <>
    {contactEnquiry?.data?.results?.length > 0 ? (
      <>
        <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-44px)] w-full">
          <table className="w-full border-collapse border-s-0 border-e-0">
            <thead className="bg-[--background] sticky top-0 z-[1]">
              <tr className="border-b border-[--border]">
                <th className="tblheader w-[30px]">
                  <input
                    id="default-checkbox"
                    type="checkbox"
                    value=""
                    className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                  />
                </th>
                {contactEnquiryHeader.map((value, thIndex) => (
                  <TableHeader
                    value={value}
                    key={thIndex}
                    thIndex={thIndex}
                    totalHeaders={contactEnquiryHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {contactEnquiry?.data?.results?.map(
                (item: any, index: number) => (
                  <tr
                    className="border-b border-[--border]"
                    key={item.ce_id}
                  >
                    <th className="w-[30px]">
                      <input
                        id="default-checkbox"
                        type="checkbox"
                        value=""
                        className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                      />
                    </th>
                    {[
                      item.ce_id,
                      // item.created_at?.split("T")[0],
                      // item.created_at?.split("T")[1].slice(0, 8),
                      item.ce_name,
                      item.ce_email,
                      item.ce_contact_no,
                      item.ce_subject,
                      item.ce_message,
                      // <StatusButton
                      //   statusbar={item.ce_status
                      //     .replace(/\s+/g, "")
                      //     .toUpperCase()}
                      //   key={item.ce_id}
                      // />,
                      <div
                        className="cursor-pointer relative flex justify-center"
                        key={item.ce_id}
                        onClick={() => {
                          setActionDorpDown(item.ce_id);
                          setActionOpen(!actionOpen);
                        }}
                      >
                        <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                        {actionDropDown === item.ce_id &&
                          actionOpen && (
                            <ActionDropDown
                              setActionDorpDown={setActionDorpDown}
                              actionDropDown={actionDropDown}
                              id={item.ce_id}
                              setId={setContactId}
                              updateUrlLabel="update"
                              updateUrl={`contact/contact_details/${item.ce_id}`}
                              deleteLabel="delete"
                              setDeleteModel={setDeleteModel}
                              deleteModel={deleteModel}
                              deleteUrl="web_portal/contact_enquiry/"
                              idKey="contact_enquiry_id"
                            />
                          )}
                      </div>,
                    ].map((cell, cellIndex) => (
                      <TableRows
                        key={cellIndex}
                        cell={cell}
                        thIndex={cellIndex}
                        totalHeaders={contactEnquiryHeader.length}
                        action={true}
                      />
                    ))}
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </>
    ) : (
      <NoData />
    )}
  </>
)} */
}
