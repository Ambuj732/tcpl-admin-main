"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import StatusButton from "@/component/Status";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import React, { useState } from "react";
import Hsnmodel from "./hsnmodel";
import MainLoader from "@/component/loaders/MainLoader";
import { Globalcontext } from "@/global/GlobalContext";
import TableHeader from "@/component/table/TableHeader";
import useGetData from "@/lib/hooks/useGetData";
import NoData from "@/component/nodata/NoData";
import TableRows from "@/component/table/TableRows";
import { FaGripLines } from "react-icons/fa6";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import UpdateHsn from "./UpdateHsn";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const hsnHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "HSN/SAC Code" },
  { label: "Tax Rate(%)" },
  { label: "Description" },
  { label: "action", width: "w-[50px]" },
];

function HsnSac() {
  // const [page_size, setPage_size] = useState(20);
  // const [tableSearch, setTableSearch] = useState("");
  // const [pageNumber, setPageNumber] = useState(1);
  const [optionSelect, setOptionSelect] = useState("select...");
  const [hsnModel, setHsnModel] = useState(false);
  const { loading, setReload } = Globalcontext();
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const [hsnId, setHsnId] = useState(0);
  const [hsnItem, setHsnItem] = useState({});
  const [updateHsn, setUpdateHsn] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);
  const {
    data: hsndata,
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
    url: "control_panel/hsnsac/",
    // payload: {
    //   page_size: page_size,
    //   page_number: pageNumber,
    //   search: tableSearch.trim(),
    //   // purchase_id: searchedId,
    // },
    // refresh: pageNumber,
    // serarchvalue: tableSearch,
  });

  const handleTabClick = () => {
    setHsnModel(!hsnModel);
  };

  return (
    <>
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={hsnId}
        deleteUrl="control_panel/hsnsac/"
        idKey="hsnsac_id"
      />
      <Hsnmodel setModel={setHsnModel} model={hsnModel} />
      <UpdateHsn
        setModel={setUpdateHsn}
        model={updateHsn}
        hsnItem={hsnItem}
        hsnId={hsnId}
      />
      <Maincontent>
        <Breadcurm
          title="HSN/SAC"
          mainlink="Masters / "
          thirdlink="HSN/SAC"
          addbtn="Add HSN/SAC"
          handleTabClick={handleTabClick}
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
            Header={hsnHeader as headerProps[]}
            dataLength={dataSize}
          >
            {hsndata?.map((item: any, index: number) => (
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
                  item.hsnsac_id,
                  item.hsnsac_code,
                  item.tax_rate,
                  item?.description?.length > 60
                    ? item.description.slice(0, 60) + "..."
                    : item.description,
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.hsnsac_id}
                    onClick={() => {
                      setActionDorpDown(item.hsnsac_id);
                      setActionOpen(!actionOpen);
                    }}
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.hsnsac_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        setUpdateModal={setUpdateHsn}
                        updateModal={updateHsn}
                        setId={setHsnId}
                        id={item.hsnsac_id}
                        item={item}
                        setItem={setHsnItem}
                        updateLabel="edit"
                        deleteLabel="delete"
                        setDeleteModel={setDeleteModel}
                        deleteModel={deleteModel}
                        deleteUrl="control_panel/hsnsac/"
                        idKey="hsnsac_id"
                      />
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={hsnHeader.length}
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
        </WithoutTabTableRes>
      </Maincontent>
    </>
  );
}

export default HsnSac;

// <StatusButton statusbar={"RESOLVED"} key={item.hsnsac_id} />,
// <div
//   className="flex justify-center items-center"
//   key={item.hsnsac_id}
//   onClick={() => !item.is_deactive}
// >
//   <Switchbutton
//     id={item.hsnsac_id}
//     isdeactive={item.is_deactive}
//     toggelclick={() =>
//       handelTooggel(
//         item.hsnsac_id,
//         item.is_deactive,
//         "control_panel/SaService/",
//         "hsnsac_id"
//       )
//     }
//   />
// </div>,

{
  /* {tableLoader ? (
    <MainLoader />
) : (
  <>
    {hsndata?.data?.results?.length > 0 ? (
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
                {hsnHeader.map((value, thIndex) => (
                  <TableHeader
                    value={value}
                    key={thIndex}
                    thIndex={thIndex}
                    totalHeaders={hsnHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {hsndata?.data?.results?.map(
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
                      item.hsnsac_id,
                      item.hsnsac_code,
                      item.tax_rate,
                      item?.description?.length > 60
                        ? item.description.slice(0, 60) + "..."
                        : item.description,
                      // <StatusButton
                      //   statusbar={item.status
                      //     .replace(/\s+/g, "")
                      //     .toUpperCase()}
                      //   key={item.hsnsac_id}
                      // />,
                      // <div
                      //   className="flex justify-center items-center"
                      //   key={item.hsnsac_id}
                      //   onClick={() => !item.is_deactive}
                      // >
                      //   <Switchbutton
                      //     id={item.hsnsac_id}
                      //     isdeactive={item.is_deactive}
                      //     toggelclick={() =>
                      //       handelTooggel(
                      //         item.hsnsac_id,
                      //         item.is_deactive,
                      //         "control_panel/SaService/",
                      //         "hsnsac_id"
                      //       )
                      //     }
                      //   />
                      // </div>,
                      <div
                        className="cursor-pointer relative flex justify-center"
                        key={item.hsnsac_id}
                        onClick={() => {
                          setActionDorpDown(item.hsnsac_id);
                          setActionOpen(!actionOpen);
                        }}
                      >
                        {/* <MdMoreHoriz className="text-font16 text-center font-bold flex justify-center" /> *
                        <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                        {actionDropDown === item.hsnsac_id &&
                          actionOpen && (
                            <ActionDropDown
                              setActionDorpDown={setActionDorpDown}
                              actionDropDown={actionDropDown}
                              setUpdateModal={setUpdateHsn}
                              updateModal={updateHsn}
                              setId={setHsnId}
                              id={item.hsnsac_id}
                              item={item}
                              setItem={setHsnItem}
                              updateLabel="edit"
                              deleteLabel="delete"
                              setDeleteModel={setDeleteModel}
                              deleteModel={deleteModel}
                              deleteUrl="control_panel/hsnsac/"
                              idKey="hsnsac_id"
                            />
                          )}
                      </div>,
                    ].map((cell, cellIndex) => (
                      <TableRows
                        key={cellIndex}
                        cell={cell}
                        thIndex={cellIndex}
                        totalHeaders={hsnHeader.length}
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
