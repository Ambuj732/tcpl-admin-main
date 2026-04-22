import Pagination from "@/component/Pagination";
import StatusButton from "@/component/Status";
import Switchbutton from "@/component/Switchbutton";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import TableRows from "@/component/table/TableRows";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import { FileSymlink } from "lucide-react";
import Image from "next/image";
import React, { SetStateAction } from "react";
import { FaGripLines } from "react-icons/fa6";

const DepositesHeader = [
  { label: "id" },
  { label: "date" },
  { label: "Admin Name" },
  { label: "Bank Name" },
  { label: "Payment mode" },
  { label: "Amount" },
  { label: "Transaction ID / UTR" },
  { label: "Transaction Receipt" },
  { label: "remark" },
  { label: "Status", width: "w-[130px]" },
  { label: "Action", width: "w-[50px]" },
];

const DepositesTable = ({
  setApproveRejectMethod,
  ApproveRejectPayload,
  setApproveRejectPayload,
  setApproveRejectToggle,
}: {
  setApproveRejectMethod: React.Dispatch<SetStateAction<string>>;
  ApproveRejectPayload: {
    fr_id: number;
    request_status: string;
    reason: string;
  };
  setApproveRejectPayload: React.Dispatch<SetStateAction<any>>;
  setApproveRejectToggle: React.Dispatch<SetStateAction<boolean>>;
}) => {
  const {
    data: BankListData,
    tableLoader,
    dataSize,
    totalItems,
    pageNumber,
    setPageNumber,
    totalPages,
  }: any = useGetDataWithPage({
    url: "control_panel/admin/fund-request/",
    payload: {
      payment_status: "PENDING",
    },
  });

  return (
    <>
      <div className=" relative border border-[--border] h-full">
        <TableWrapper
          loader={tableLoader}
          Header={DepositesHeader as headerProps[]}
          dataLength={dataSize}
        >
          {BankListData?.map((item: any, index: number) => (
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
                item.fr_id,
                item.created_at,
                item.admin_name,
                item.bank_detail?.bank_name,
                item.deposite_category?.counter_deposit
                  ? "Counter Deposit"
                  : item.deposite_category?.online_transaction
                  ? "Online Transaction"
                  : "CDM Deposit",
                item.deposite_amount,
                item.transaction_id ? item.transaction_id : item?.utr_number,
                <div
                  className="flex justify-start items-center gap-2 text-[--darkBlue]"
                  key={item.fr_id}
                  onClick={() => window.open(item.payment_proof, "_blank")}
                >
                  <FileSymlink className="size-[20px] " />{" "}
                  <span className="text-[12px] ">Click to view</span>
                </div>,
                item.remark,
                <StatusButton
                  statusbar={item?.request_status
                    ?.replace(/\s+/g, "")
                    ?.toUpperCase()}
                  key={item.admin_id}
                />,

                <div
                  key={index}
                  className={` !px-3 ${
                    item?.request_status === "REVERSED"
                      ? "bg-gray-100 p-0 px-0 py-0 h-full cursor-not-allowed"
                      : "cursor-pointer"
                  }`}
                >
                  <div className="flex justify-center items-center ">
                    <DropdownMenu>
                      <DropdownMenuTrigger className="focus:outline-none">
                        <div className="rounded-full  flex justify-center items-center ">
                          <FaGripLines
                            className={`text-font16 text-center font-bold flex justify-center text-[--darkBlue] ${
                              item?.request_status === "REVERSED"
                                ? " cursor-not-allowed"
                                : ""
                            }`}
                          />
                        </div>
                      </DropdownMenuTrigger>
                      {item.request_status === "PENDING" && (
                        <DropdownMenuContent
                          align="end"
                          className="border-[--border] !w-[100px]"
                        >
                          <>
                            <DropdownMenuItem
                              onClick={(e: any) => {
                                e.stopPropagation();
                                //   handelUpdateClick(item.fr_id);
                                setApproveRejectMethod("Approve");
                                setApproveRejectPayload({
                                  ...ApproveRejectPayload,
                                  fr_id: item.fr_id,
                                  request_status: "APPROVED",
                                });
                                setApproveRejectToggle(true);
                              }}
                            >
                              Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={(e: any) => {
                                e.stopPropagation();
                                //   handleDeleteClick(item.fr_id);
                                setApproveRejectMethod("Reject");
                                setApproveRejectPayload({
                                  ...ApproveRejectPayload,
                                  fr_id: item.fr_id,
                                  request_status: "REJECTED",
                                });
                                setApproveRejectToggle(true);
                              }}
                            >
                              Reject
                            </DropdownMenuItem>
                          </>
                        </DropdownMenuContent>
                      )}
                      {item.request_status === "APPROVED" && (
                        <DropdownMenuContent
                          align="end"
                          className="border-[--border] !w-[100px]"
                        >
                          <>
                            <DropdownMenuItem
                              onClick={(e: any) => {
                                e.stopPropagation();
                                //   handelUpdateClick(item.fr_id);
                                setApproveRejectMethod("Reverse");
                                setApproveRejectPayload({
                                  ...ApproveRejectPayload,
                                  fr_id: item.fr_id,
                                  request_status: "REVERSED",
                                });
                                setApproveRejectToggle(true);
                              }}
                            >
                              REVERSED
                            </DropdownMenuItem>
                          </>
                        </DropdownMenuContent>
                      )}
                    </DropdownMenu>
                  </div>
                </div>,
              ].map((cell, cellIndex) => (
                <TableRows
                  key={cellIndex}
                  cell={cell}
                  thIndex={cellIndex}
                  totalHeaders={DepositesHeader.length}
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
      </div>
    </>
  );
};

export default DepositesTable;
