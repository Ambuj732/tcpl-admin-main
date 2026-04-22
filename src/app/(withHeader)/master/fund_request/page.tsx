"use client";
import React, { useState } from "react";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import useGetData from "@/lib/hooks/useGetData";
import ApproveRejectModal from "../../depositesmanagement/deposites/ApproveRejectModal";
import FundRequestTable from "../../depositesmanagement/deposites/FundRequestTable";
import BankListTable from "../../depositesmanagement/banks/BankListTable";
import BankAddmodel from "../../depositesmanagement/banks/BankAddmodel";
import { Globalcontext } from "@/global/GlobalContext";
import TableBodyWrapperAdmin from "@/component/table/TableBodyWrapperAdmin";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const BankListHeader = [
  { label: "id" },
  { label: "Bank Name" },
  { label: "Branch Name" },
  { label: "Acc Number" },
  { label: "Account Type" },
  { label: "IFCS Code" },
  { label: "Deposit Category" },
  { label: "Action", width: "w-[50px]" },
];

const FundRequestHeader = [
  { label: "id" },
  { label: "Bank Name" },
  { label: "Payment mode" },
  { label: "Amount" },
  { label: "Transaction ID" },
  { label: "Transaction Receipt" },
  { label: "Status" },
  { label: "Action", width: "w-[50px]" },
];

function FundRequest() {
  const [SelectedTab, setSelectedTab] = useState("fund_request");

  const [optionSelect, setOptionSelect] = useState("select...");

  const [ApproveRejectMethod, setApproveRejectMethod] = useState("");
  const [ApproveRejectToggle, setApproveRejectToggle] = useState(false);

  const [ApproveRejectPayload, setApproveRejectPayload]: any = useState({
    fr_id: 0,
    request_status: "",
    reason: "",
  });

  const [bankModel, setBankModel] = useState(false);
  const [BankId, setBankId] = useState<number | null>(null);
  const [BankItem, setBankItem] = useState({});
  const [deleteModel, setDeleteModel] = useState(false);
  const [checkedValue, setCheckedValue]: any = useState([]);
  const { reload } = Globalcontext();
  const {
    data: BankListData,
    setData,
    tableLoader,
    dataSize,
    page_size,
    setPage_size,
    setTableSearch,
    totalItems,
    pageNumber,
    setPageNumber,
    totalPages,
    tableSearch,
  }: any = useGetDataWithPage({
    url:
      SelectedTab === "bank_list"
        ? "control_panel/admin/banks/bank-details/"
        : "control_panel/admin/fund-request/",
    refresh: SelectedTab || reload,
  });

  const handleTabClick = () => {
    setBankModel(!bankModel);
    setBankId(0);
  };
  const handleDeleteClick = (id: any) => {
    setApproveRejectMethod("Reject");
    setApproveRejectPayload({
      ...ApproveRejectPayload,
      fr_id: id,
      request_status: "REJECT",
    });
    setApproveRejectToggle(true);
  };
  const handelUpdateClick = (item: Record<string, any>) => () => {
    setApproveRejectMethod("Approve");
    setApproveRejectPayload({
      ...ApproveRejectPayload,
      fr_id: item,
      request_status: "ACCEPT",
    });
    setApproveRejectToggle(true);
  };
  const handelBankUpdateClick = () => {
    setBankModel(!bankModel);
  };

  const checkBoxValue = () => {
    const id = BankListData.map((item: any) => item.hsnsac_id);
    setCheckedValue(id);
    if (dataSize === checkedValue.length) {
      setCheckedValue([]);
    }
  };

  const handelBankDeleteClick = () => {
    setDeleteModel(!deleteModel);
  };

  return (
    <>
      {bankModel && (
        <BankAddmodel
          setModel={setBankModel}
          model={bankModel}
          BankItem={BankItem}
          BankId={BankId as unknown as number}
          setBankId={setBankId}
        />
      )}

      {/* Approve /Reject modal */}
      <ApproveRejectModal
        model={ApproveRejectToggle}
        setModel={setApproveRejectToggle}
        ApproveRejectPayload={ApproveRejectPayload}
        setApproveRejectPayload={setApproveRejectPayload}
        ApproveRejectMethod={ApproveRejectMethod}
        setApproveRejectMethod={setApproveRejectMethod}
      />

      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={BankId as unknown as number}
        deleteUrl="control_panel/admin/banks/bank-details/"
        idKey="bank_details_id"
      />
      <Maincontent>
        <Breadcurm
          title="Fund Request Management"
          mainlink="Masters / "
          thirdlink="Fund Request Management"
          addbtn={SelectedTab === "bank_list" ? "Add" : ""}
          handleTabClick={handleTabClick}
        />
        <div className="flex justify-start items-center gap-2 *:px-2 h-[40px] border-b border-[--border]">
          <h1
            className={`${
              SelectedTab === "fund_request" ? "bg-[--green] text-white" : ""
            } h-full flex justify-center items-center cursor-pointer`}
            onClick={() => setSelectedTab("fund_request")}
          >
            Fund Request
          </h1>

          <h1
            className={`${
              SelectedTab === "bank_list" ? "bg-[--green] text-white" : ""
            } h-full flex justify-center items-center cursor-pointer`}
            onClick={() => setSelectedTab("bank_list")}
          >
            Bank List
          </h1>
        </div>
        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          setOptionSelect={setOptionSelect}
          // optionSelect={optionSelect}
          tableSearch={tableSearch}
          setTableSearch={setTableSearch}
        />
        <WithoutTabTableRes WithoutTabTableClass="!h-[calc(100%-175px)] !lg:h-[calc(100%-216px)]">
          <TableBodyWrapperAdmin
            loader={tableLoader}
            dataLength={dataSize}
            hsnHeader={
              SelectedTab === "fund_request"
                ? FundRequestHeader
                : (BankListHeader as any)
            }
            dataSize={dataSize}
            checkedValue={checkedValue}
            handelChangeIsChecked={() => checkBoxValue()}
          >
            {SelectedTab === "fund_request" ? (
              <FundRequestTable
                allData={BankListData}
                handelUpdateClick={handelUpdateClick}
                handleDeleteClick={handleDeleteClick}
                setApproveRejectMethod={setApproveRejectMethod}
                setApproveRejectPayload={setApproveRejectPayload}
                ApproveRejectPayload={ApproveRejectPayload}
                setApproveRejectToggle={setApproveRejectToggle}
              />
            ) : (
              <BankListTable
                allData={BankListData}
                setBankId={setBankId}
                handleDeleteClick={() => handelBankDeleteClick()}
                setBankItem={setBankItem}
                handelUpdateClick={() => handelBankUpdateClick()}
              />
            )}
          </TableBodyWrapperAdmin>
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

export default FundRequest;
