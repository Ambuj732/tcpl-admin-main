"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Sorting from "@/component/sorting/shorting";
import TableHeader from "@/component/table/TableHeader";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetData from "@/lib/hooks/useGetData";
import { useState } from "react";
import ImportModal from "./ImportModal";
import ExportModal from "./ExportModal";
import TableRows from "@/component/table/TableRows";
import Pagination from "@/component/Pagination";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const categoryHeader = [
  { label: "id", width: "w-[50px]" },
  { label: "date" },
  { label: "product name" },
  { label: "serial number" },
];

function Page() {
  // const [page_size, setPage_size] = useState(20);
  // const [pageNumber, setPageNumber] = useState(1);

  // const [search, setSearch] = useState("");
  const [optionSelect, setOptionSelect] = useState("select...");
  const [importModal, setImportModal] = useState(false);
  const [exportModal, setExportModal] = useState(false);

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
    url: "control_panel/device-serial-number/",
    // payload: {
    //   page_size: page_size,
    //   page_number: pageNumber,
    //   search: search.trim(),
    // },
    // serarchvalue: search,
  });

  return (
    <>
      {importModal && (
        <ImportModal modal={importModal} setModal={setImportModal} />
      )}
      {exportModal && (
        <ExportModal modal={exportModal} setModal={setExportModal} />
      )}
      <Maincontent>
        <Breadcurm
          title="Stock In / Purchase"
          mainlink="Stock / "
          thirdlink="Stock In / Purchase"
          updatebtn="import"
          handleUpdateClick={() => setImportModal(true)}
          addbtn="export"
          handleTabClick={() => setExportModal(true)}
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
            Header={categoryHeader as headerProps[]}
            dataLength={dataSize}
            action={false}
          >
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
                  item.ps_id,
                  item.created_at,
                  item.product_name,
                  item.serial_number,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={categoryHeader.length}
                    action={false}
                  />
                ))}
              </tr>
            ))}
          </TableWrapper>
          {/* <Pagination /> */}
          <Pagination
            page_size={dataSize}
            totalPages={totalPages}
            totalcount={totalItems}
            setPageNumber={setPageNumber}
            pageNumber={pageNumber}
          />
        </WithoutTabTableRes>
      </Maincontent>
    </>
  );
}

export default Page;
{
  /* <table className="w-full border-collapse border-s-0 border-e-0">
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
      {categoryHeader.map((value, thIndex) => (
        <TableHeader
          value={value}
          key={thIndex}
          thIndex={thIndex}
          // action={true}
          totalHeaders={categoryHeader.length}
        />
      ))}
    </tr>
  </thead>
  <tbody>
  </tbody>
  </table> */
}
