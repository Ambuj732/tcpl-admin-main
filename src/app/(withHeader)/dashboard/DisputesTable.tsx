import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import Pagination from "@/component/Pagination";
import StatusButton from "@/component/Status";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import TableRows from "@/component/table/TableRows";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import React, { SetStateAction, useState } from "react";
import { FaGripLines } from "react-icons/fa6";

const DisputeHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "date" },
  { label: "admin name" },
  { label: "customer name" },
  { label: "customer number" },
  // { label: "pud unique id" },
  { label: "sp name" },
  { label: "transaction id" },
  { label: "transaction amount" },
  { label: "transaction status", width: "w-[130px]" },
  { label: "status", width: "w-[130px]" },

  // { label: "check status", width: "w-[50px]" },
  { label: "action", width: "w-[50px]" },
];

const DisputesTable = ({
  setUpdateModal,
  setItem,
  setIsReverse,
}: {
  setUpdateModal: React.Dispatch<SetStateAction<boolean>>;
  setItem: React.Dispatch<SetStateAction<any>>;
  setIsReverse: React.Dispatch<SetStateAction<string>>;
}) => {
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const {
    data: BankListData,
    tableLoader,
    dataSize,
    totalItems,
    pageNumber,
    setPageNumber,
    totalPages,
  }: any = useGetDataWithPage({
    url: "control_panel/admin/transaction-dispute/",
    payload: {
      transaction_status: "PENDING",
    },
  });

  return (
    <>
      <div className=" relative border border-[--border] h-full">
        <TableWrapper
          loader={tableLoader}
          Header={DisputeHeader as headerProps[]}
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
                item.td_id,
                item.created_at,
                item.admin_name,
                item.customer_name,
                item.customer_number,
                item.sp_name,
                item.transaction_id,
                item.transaction_amount,
                <StatusButton
                  statusbar={item.transaction_status}
                  key={item.admin_id}
                />,
                <StatusButton
                  statusbar={item.dispute_generate_status}
                  key={item.admin_id}
                />,

                <div
                  className="cursor-pointer relative flex justify-center"
                  key={item.td_id}
                  onClick={
                    item.dispute_generate_status === "PENDING"
                      ? () => {
                          setActionDorpDown(item.td_id);
                          setActionOpen(!actionOpen);
                        }
                      : undefined
                  }
                >
                  <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                  {actionDropDown === item.td_id && actionOpen && (
                    <ActionDropDown
                      setActionDorpDown={setActionDorpDown}
                      actionDropDown={actionDropDown}
                    >
                      <li
                        onClick={() => {
                          setUpdateModal(true);
                          setItem(item);
                          setIsReverse("SETTLED");
                        }}
                        className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
                      >
                        <button type="button" className="capitalize">
                          release
                        </button>
                      </li>
                      <li
                        onClick={() => {
                          setUpdateModal(true);
                          setItem(item);
                          setIsReverse("REJECTED");
                        }}
                        className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
                      >
                        <button type="button" className="capitalize">
                          reject
                        </button>
                      </li>
                    </ActionDropDown>
                  )}
                </div>,
              ].map((cell, cellIndex) => (
                <TableRows
                  key={cellIndex}
                  cell={cell}
                  thIndex={cellIndex}
                  totalHeaders={DisputeHeader.length}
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

export default DisputesTable;
