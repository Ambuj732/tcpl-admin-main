"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import MainLoader from "@/component/loaders/MainLoader";
import NoData from "@/component/nodata/NoData";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import StatusButton from "@/component/Status";
import TableHeader from "@/component/table/TableHeader";
import TableRows from "@/component/table/TableRows";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import { Globalcontext } from "@/global/GlobalContext";
import useGetData from "@/lib/hooks/useGetData";
import React, { useState } from "react";
import viewImage from "@/img/viewimage.svg";
import Image from "next/image";
import { FaGripLines } from "react-icons/fa6";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const expenseHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "Date" },
  { label: "Expense Type" },
  { label: "Payment Method" },
  { label: "Amount" },
  // { label: "Transaction receipts no." },
  { label: "Attachment" },
  { label: "Description" },
  { label: "action", width: "w-[50px]" },
];

function Expense() {
  // const [page_size, setPage_size] = useState(20);
  // const [pageNumber, setPageNumber] = useState(1);
  // const [tableSearch, setTableSearch] = useState("");
  const [optionSelect, setOptionSelect] = useState("select...");
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);
  const [expenseId, setExpenseId] = useState(0);
  const { loader, setReload } = Globalcontext();

  const {
    data: expensedata,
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
    url: "control_panel/expense/",
    // payload: {
    //   page_size: page_size,
    //   page_number: pageNumber,
    //   search: tableSearch.trim(),
    //   // purchase_id: searchedId,
    // },
    // refresh: pageNumber,
    // serarchvalue: tableSearch,
  });

  const ViewImage = (file: any) => {
    if (file) {
      window.open(`${file}`);
    }
  };
  return (
    <>
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={expenseId}
        deleteUrl="control_panel/expense/"
        idKey="expense_id"
      />
      <Maincontent>
        <Breadcurm
          title="expense"
          mainlink="expense"
          urlbtn="Add expense"
          url="/expense/create_expense"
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
            Header={expenseHeader as headerProps[]}
            dataLength={expensedata?.data?.results?.length}
          >
            {expensedata?.data?.results?.map((item: any, index: number) => (
              <tr
                className="!border-b !border-[--border] hover:bg-[--background]"
                key={item.expense_id}
              >
                <td className="tblheader">
                  <input
                    id="default-checkbox"
                    type="checkbox"
                    value=""
                    className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                  />
                </td>
                {[
                  item.expense_id,
                  item.expense_date.split("T")[0],
                  item.expense_type,
                  item.expense_payment_type,
                  item.expense_amount,
                  // item.transaction_receipts_no,

                  item?.expense_attachment?.file_paths && (
                    <div className="flex justify-start gap-1" key={index}>
                      {item?.expense_attachment?.file_paths.map(
                        (file: any, idx: any) => (
                          <div onClick={() => ViewImage(file)} key={idx}>
                            <Image
                              src={viewImage}
                              alt=""
                              width={100}
                              height={100}
                              className="w-[20px] h-[20px]"
                            />
                          </div>
                        )
                      )}
                    </div>
                  ),
                  <p
                    key={index}
                    dangerouslySetInnerHTML={{
                      __html:
                        item.expense_description.length > 60
                          ? item.expense_description.slice(0, 60) + "..."
                          : item.expense_description,
                    }}
                    className="dotted-list"
                  />,
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.expense_id}
                    onClick={() => {
                      setActionDorpDown(item.expense_id);
                      setActionOpen(!actionOpen);
                    }}
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.expense_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        id={item.expense_id}
                        setId={setExpenseId}
                        item={item}
                        updateUrlLabel="edit"
                        updateUrl={`/expense/${item.expense_id}`}
                        deleteLabel="delete"
                        setDeleteModel={setDeleteModel}
                        deleteModel={deleteModel}
                        deleteUrl="control_panel/expense/"
                        idKey="expense_id"
                      />
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={expenseHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            ))}
          </TableWrapper>
          {/* {tableLoader ? (
            <MainLoader />
          ) : (
            <>
              {expensedata?.data?.results?.length > 0 ? (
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
                          {expenseHeader.map((value, thIndex) => (
                            <TableHeader
                              value={value}
                              key={thIndex}
                              thIndex={thIndex}
                              totalHeaders={expenseHeader.length}
                              action={true}
                            />
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {expensedata?.data?.results?.map(
                          (item: any, index: number) => (
                            <tr
                              className="border-b border-[--border]"
                              key={item.expense_id}
                            >
                              <td className="tblheader">
                                <input
                                  id="default-checkbox"
                                  type="checkbox"
                                  value=""
                                  className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                                />
                              </td>
                              {[
                                item.expense_id,
                                item.expense_date.split("T")[0],
                                item.expense_type,
                                item.expense_payment_type,
                                item.expense_amount,
                                // item.transaction_receipts_no,

                                item?.expense_attachment?.file_paths && (
                                  <div
                                    className="flex justify-start gap-1"
                                    key={index}
                                  >
                                    {item?.expense_attachment?.file_paths.map(
                                      (file: any, idx: any) => (
                                        <div
                                          onClick={() => ViewImage(file)}
                                          key={idx}
                                        >
                                          <Image
                                            src={viewImage}
                                            alt=""
                                            width={100}
                                            height={100}
                                            className="w-[20px] h-[20px]"
                                          />
                                        </div>
                                      )
                                    )}
                                  </div>
                                ),
                                <p
                                  key={index}
                                  dangerouslySetInnerHTML={{
                                    __html:
                                      item.expense_description.length > 60
                                        ? item.expense_description.slice(
                                            0,
                                            60
                                          ) + "..."
                                        : item.expense_description,
                                  }}
                                  className="dotted-list"
                                />,
                                <div
                                  className="cursor-pointer relative flex justify-center"
                                  key={item.expense_id}
                                  onClick={() => {
                                    setActionDorpDown(item.expense_id);
                                    setActionOpen(!actionOpen);
                                  }}
                                >
                                  <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                                  {actionDropDown === item.expense_id &&
                                    actionOpen && (
                                      <ActionDropDown
                                        setActionDorpDown={setActionDorpDown}
                                        actionDropDown={actionDropDown}
                                        id={item.expense_id}
                                        setId={setExpenseId}
                                        item={item}
                                        updateUrlLabel="edit"
                                        updateUrl={`/expense/${item.expense_id}`}
                                        deleteLabel="delete"
                                        setDeleteModel={setDeleteModel}
                                        deleteModel={deleteModel}
                                        deleteUrl="control_panel/expense/"
                                        idKey="expense_id"
                                      />
                                    )}
                                </div>,
                              ].map((cell, cellIndex) => (
                                <TableRows
                                  key={cellIndex}
                                  cell={cell}
                                  thIndex={cellIndex}
                                  totalHeaders={expenseHeader.length}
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
                    )} */}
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
}

export default Expense;
