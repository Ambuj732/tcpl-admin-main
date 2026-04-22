import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FaGripLines } from "react-icons/fa6";
import { CiImageOn } from "react-icons/ci";
import { FileSymlink } from "lucide-react";
import StatusButton from "@/component/Status";

const FundRequestTable = ({
  allData,
  handelUpdateClick,
  handleDeleteClick,
  setApproveRejectMethod,
  setApproveRejectPayload,
  ApproveRejectPayload,
  setApproveRejectToggle,
}: {
  allData: any;
  handelUpdateClick: any;
  handleDeleteClick: any;
  setApproveRejectMethod: any;
  setApproveRejectPayload: any;
  ApproveRejectPayload: any;
  setApproveRejectToggle: any;
}) => {
  return allData?.map((item: any, index: any) => (
    <tr
      key={item.fr_id}
      className="hover:bg-gray-100 !border-b border-[--border] whitespace-nowrap"
    >
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium ">
        {item.fr_id}
      </td>{" "}
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium ">
        {item.created_at}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium ">
        {item.admin_name}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium ">
        {item.bank_detail?.bank_name}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium ">
        {item?.deposite_category?.counter_deposit
          ? "Counter Deposit"
          : item?.deposite_category?.online_transaction
          ? "Online Transaction"
          : "CDM Deposit"}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium ">
        {item.deposite_amount}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium ">
        {item.transaction_id ? item.transaction_id : item?.utr_number}
      </td>
      <td
        className="truncate max-w-[200px] cursor-pointer"
        onClick={() => window.open(item.payment_proof, "_blank")}
      >
        {/* <CiImageOn className="size-[23px]" /> */}
        <div className="flex justify-start items-center gap-2 text-[--darkBlue]">
          <FileSymlink className="size-[20px] " />{" "}
          <span className="text-[12px] ">Click to view</span>
        </div>
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium ">
        {item.remark}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium ">
        <StatusButton
          statusbar={item?.request_status?.replace(/\s+/g, "").toUpperCase()}
          key={item.service_id}
        />
      </td>
      <td
        className={`border-l border-[--border] !px-3 ${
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
      </td>
    </tr>
  ));
};

export default FundRequestTable;
