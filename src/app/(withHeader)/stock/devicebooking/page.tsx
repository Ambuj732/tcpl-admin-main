"use client";
import React, { useState } from "react";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Sorting from "@/component/sorting/shorting";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import TableHeader from "@/component/table/TableHeader";
import TableRows from "@/component/table/TableRows";
import Pagination from "@/component/Pagination";
import MainLoader from "@/component/loaders/MainLoader";
import useGetData from "@/lib/hooks/useGetData";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import StatusButton from "@/component/Status";
import { FaGripLines } from "react-icons/fa6";
import ApproveModal from "./ApproveModal";
import RejetModal from "./RejetModal";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const OrderHeader = [
  { label: "id" },
  { label: "date" },
  { label: "user details" },
  { label: "booking id" },
  { label: "total quantity" },
  { label: "unit price" },
  { label: "total price" },
  { label: "Status", width: "w-[130px]" },
  // { label: "track id" },
  { label: "action", width: "w-[50px]" },
];

const DeviceBooking = () => {
  // const [page_size, setPage_size] = useState(20);
  // const [pageNumber, setPageNumber] = useState(1);
  // const [search, setSearch] = useState("");
  const [optionSelect, setOptionSelect] = useState("select...");
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const [approveModal, setApproveModal] = useState(false);
  const [product_id, setProduct_id] = useState("");
  const [doId, setDoId] = useState("");
  const [rejectModal, setRejectModal] = useState(false);

  const {
    data: category,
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
    url: "control_panel/device-order/",
    // payload: {
    //   page_size: page_size,
    //   page_number: pageNumber,
    //   search: search.trim(),
    // },
    // serarchvalue: search,
  });

  return (
    <>
      {approveModal && (
        <ApproveModal
          modal={approveModal}
          setModal={setApproveModal}
          product_id={product_id}
          doId={doId}
        />
      )}
      {rejectModal && (
        <RejetModal modal={rejectModal} setModal={setRejectModal} doId={doId} />
      )}
      <Maincontent>
        {" "}
        <Breadcurm
          title="Device Booking"
          mainlink="Stock / "
          thirdlink="Device Booking"
        />
        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          setOptionSelect={setOptionSelect}
          optionSelect={optionSelect}
          setTableSearch={setTableSearch}
        />
        <WithoutTabTableRes>
          {tableLoader ? (
            <MainLoader />
          ) : (
            <>
              <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-44px)] w-full">
                <table className="w-full border-collapse border-s-0 border-e-0">
                  <thead className="bg-[--background] sticky top-0 z-[1]">
                    <tr className="border-b border-[--border]">
                      <th className="tblheader w-[60px]">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                        />
                      </th>
                      {OrderHeader.map((value, thIndex) => (
                        <TableHeader
                          value={value}
                          key={thIndex}
                          thIndex={thIndex}
                          action={true}
                          totalHeaders={OrderHeader.length}
                        />
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {category?.map((item: any, index: number) => (
                      <tr key={index} className="border-b border-[--border]">
                        <th className="tblheader">
                          <input
                            id="default-checkbox"
                            type="checkbox"
                            value=""
                            className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                          />
                        </th>
                        {[
                          item?.do_id,
                          item?.created_at,
                          <React.Fragment key={item?.created_at}>
                            <p>{item?.customer_name}</p>
                            <p>{item?.customer_contact}</p>
                          </React.Fragment>,
                          item?.booking_id,
                          item?.total_quantity,
                          item?.unit_price,
                          item?.total_price,
                          <StatusButton
                            key={item?.created_at}
                            statusbar={item?.order_status}
                          />,
                          // <div
                          //   key={item?.created_at}
                          //   className="btn-blue min-h-1"
                          //   onClick={() => {
                          //     // setSelectedOrder(item);
                          //     // setTrackingModal(true);
                          //   }}
                          // >
                          //   track id
                          // </div>,
                          <div
                            className="cursor-pointer relative flex justify-center"
                            key={item.do_id}
                            onClick={
                              item?.order_status === "PENDING" ||
                              item?.order_status === "PARTIALLY APPROVED"
                                ? () => {
                                    setActionDorpDown(item.do_id);
                                    setActionOpen(!actionOpen);
                                  }
                                : undefined
                            }
                          >
                            {/* <MdMoreHoriz className="text-font16 text-center font-bold flex justify-center" /> */}
                            <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                            {actionDropDown === item.do_id && actionOpen && (
                              <ActionDropDown
                                setActionDorpDown={setActionDorpDown}
                                actionDropDown={actionDropDown}
                                id={item.do_id}
                                item={item}
                              >
                                {item?.order_status !== "APPROVED" && (
                                  <li
                                    onClick={() => {
                                      setApproveModal(true);
                                      setProduct_id(item.product);
                                      setDoId(item.do_id);
                                    }}
                                    className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
                                  >
                                    Approve
                                  </li>
                                )}
                                <li
                                  onClick={() => {
                                    setRejectModal(true);
                                    setDoId(item.do_id);
                                  }}
                                  className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
                                >
                                  Reject
                                </li>
                              </ActionDropDown>
                            )}
                          </div>,
                        ].map((cell, cellIndex) => (
                          <TableRows
                            key={cellIndex}
                            cell={cell}
                            thIndex={cellIndex}
                            totalHeaders={OrderHeader.length}
                            action={true}
                          />
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Pagination
                page_size={dataSize}
                totalcount={totalItems}
                totalPages={totalPages}
                pageNumber={pageNumber}
                setPageNumber={setPageNumber}
              />
            </>
          )}{" "}
        </WithoutTabTableRes>
      </Maincontent>
    </>
  );
};

export default DeviceBooking;
