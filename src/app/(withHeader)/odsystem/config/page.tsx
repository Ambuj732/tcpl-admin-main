"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import StatusButton from "@/component/Status";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import React, { useState } from "react";
// import Hsnmodel from "./hsnmodel";
import MainLoader from "@/component/loaders/MainLoader";
import { Globalcontext } from "@/global/GlobalContext";
import TableHeader from "@/component/table/TableHeader";
import useGetData from "@/lib/hooks/useGetData";
import NoData from "@/component/nodata/NoData";
import TableRows from "@/component/table/TableRows";
import { FaGripLines } from "react-icons/fa6";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
// import UpdateHsn from "./UpdateHsn";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import Configmodel from "./configmodel";

const configHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "name" },
  { label: "opt in fee" },
  { label: "opt in gst" },
  { label: "free days" },
  { label: "max interest days" },
  { label: "daily interest rate" },
  { label: "capitalization policy" },
  { label: "action", width: "w-[50px]" },
];

function Config() {
  // const [page_size, setPage_size] = useState(20);
  // const [tableSearch, setTableSearch] = useState("");
  // const [pageNumber, setPageNumber] = useState(1);
  const [optionSelect, setOptionSelect] = useState("select...");
  const [configModel, setConfigModel] = useState(false);
  const { loading, setReload } = Globalcontext();
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  // const [hsnId, setHsnId] = useState(0);
  const [configItem, setConfigItem] = useState({});
  const [updateConfig, setUpdateConfig] = useState(false);
  const {
    data: configdata,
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
    url: "control_panel/over-draft/configuration/",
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
    setUpdateConfig(false);
    setConfigItem({});
    setConfigModel(true);
  };

  return (
    <>
      <Configmodel
        setModel={setConfigModel}
        model={configModel}
        isEdit={updateConfig}
        editData={configItem}
        setUpdateConfig={setUpdateConfig}
      />

      <Maincontent>
        <Breadcurm
          title="OD System Config"
          mainlink="Masters / "
          thirdlink="OD System Config"
          addbtn={configdata.length === 0 ? "Add OD System Config" : ""}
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
            Header={configHeader as headerProps[]}
            dataLength={dataSize}
          >
            {configdata?.map((item: any, index: number) => (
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
                  item.custom_index,
                  item.name,
                  item.opt_in_fee,
                  item.opt_in_gst,
                  item.free_days,
                  item.max_interest_days,
                  item.daily_interest_rate,
                  item.capitalization_policy,
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.odc_id}
                    onClick={() => {
                      setUpdateConfig(true);
                      setConfigItem(item);
                      setConfigModel(true);
                    }}
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.odc_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        setUpdateModal={setUpdateConfig}
                        updateModal={updateConfig}
                        // setId={setHsnId}
                        id={item.odc_id}
                        item={item}
                        setItem={setConfigItem}
                        updateLabel="edit"
                        deleteUrl="control_panel/over-draft/configuration/"
                        idKey="odc_id"
                      />
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={configHeader.length}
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

export default Config;
