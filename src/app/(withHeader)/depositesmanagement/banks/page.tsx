"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import { headerProps } from "@/component/table/TableBodyWrapper";
import TableBodyWrapperAdmin from "@/component/table/TableBodyWrapperAdmin";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import React, { useState } from "react";
import BankListTable from "./BankListTable";
import BankAddmodel from "./BankAddmodel";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import { useRouter } from "next/navigation";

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

const BanksPage = () => {
  const router = useRouter();

  const [optionSelect, setOptionSelect] = useState("select...");
  const [bankModel, setBankModel] = useState(false);
  const [BankId, setBankId] = useState<number | null>(0);
  const [BankItem, setBankItem] = useState({});
  const [deleteModel, setDeleteModel] = useState(false);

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
    url: "control_panel/admin/banks/bank-details/",
  });

  const handleTabClick = () => {
    setBankModel(!bankModel);
    setBankId(0);
  };

  const handelBankUpdateClick = () => {
    setBankModel(!bankModel);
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
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={BankId as unknown as number}
        deleteUrl="control_panel/admin/banks/bank-details/"
        idKey="bank_details_id"
      />
      <Maincontent>
        <Breadcurm
          title="Banks"
          mainlink="documents / "
          thirdlink="banks LIST "
          addbtn="Add"
          handleTabClick={() =>
            router.push(`/depositesmanagement/banks/bankform/${BankId}`)
          }
        />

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
            hsnHeader={BankListHeader as headerProps[]}
            dataSize={dataSize}
          >
            <BankListTable
              allData={BankListData}
              setBankId={setBankId}
              handleDeleteClick={() => handelBankDeleteClick()}
              setBankItem={setBankItem}
              handelUpdateClick={() => handelBankUpdateClick()}
            />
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
};

export default BanksPage;
