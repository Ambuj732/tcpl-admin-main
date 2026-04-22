"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import StatusButton from "@/component/Status";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import TableRows from "@/component/table/TableRows";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import { useState } from "react";
import { FaGripLines } from "react-icons/fa6";
import OdAccountNewLimitModel from "./odnewlimitmodel";
import WaveOffModel from "./waveoffmodel";

const odAccountHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "created at" },
  { label: "name" },
  { label: "contact no" },
  { label: "approved limit" },
  { label: "used limit" },
  { label: "available limit" },
  { label: "interest rate" },
  { label: "description" },
  { label: "status" },
  { label: "action", width: "w-[50px]" },
];

function OdAccount() {
  const [optionSelect, setOptionSelect] = useState("select...");

  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);

  const [selectedId, setSelectedId] = useState(0);
  const [configItem, setConfigItem] = useState({});
  const [updateConfig, setUpdateConfig] = useState(false);

  const [configModel, setConfigModel] = useState(false);
  const [waveOffModel, setWaveOffModel] = useState(false);

  const {
    data: odAccountData,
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
    url: "control_panel/over-draft/account/",
  });

  const handleTabClick = () => {
    setUpdateConfig(false);
    setConfigItem({});
    setConfigModel(true);
  };

  return (
    <>
      {/* CHANGE LIMIT MODEL */}
      <OdAccountNewLimitModel
        setModel={setConfigModel}
        model={configModel}
        isEdit={updateConfig}
        editData={configItem}
        setUpdateConfig={setUpdateConfig}
      />

      {/* WAVE OFF MODEL */}
      <WaveOffModel
        setModel={setWaveOffModel}
        model={waveOffModel}
        data={configItem}
        id={selectedId}
      />

      <Maincontent>
        <Breadcurm
          title="OD Account"
          mainlink="Masters / "
          thirdlink="OD Account"
          handleTabClick={handleTabClick}
        />
        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          optionSelect={optionSelect}
          setOptionSelect={setOptionSelect}
          setTableSearch={setTableSearch}
        />

        <WithoutTabTableRes>
          <TableWrapper
            loader={tableLoader}
            Header={odAccountHeader as headerProps[]}
            dataLength={dataSize}
          >
            {odAccountData?.map((item: any, index: number) => (
              <tr
                key={index}
                className="!border-b !border-[--border] hover:bg-[--background]"
              >
                <th className="tblheader">
                  <input
                    type="checkbox"
                    className="w-[13px] h-[13px] border-[--border] accent-[--border]"
                  />
                </th>

                {[
                  item.custom_index,
                  item.created_at,
                  item.user_name,
                  item.contact_no,
                  item.approved_limit,
                  item.used_limit,
                  item.available_limit,
                  item.interest_rate,
                  item.description,
                  <StatusButton
                    statusbar={item.status.replace(/\s+/g, "").toUpperCase()}
                    key={"status" + item.odac_id}
                  />,

                  /* ACTION BUTTON ====================================================== */
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.odac_id}
                    onClick={() => {
                      setActionDorpDown(item.odac_id);
                      setActionOpen((prev) =>
                        actionDropDown === item.odac_id ? !prev : true
                      );
                      setConfigItem(item);
                      setSelectedId(item.odac_id);
                    }}
                  >
                    <FaGripLines className="text-font16 text-[--green]" />

                    {actionDropDown === item.odac_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        setItem={setConfigItem}
                        item={item}
                        id={item.odac_id}
                        setId={setSelectedId}
                        // updateLabel="Edit"
                        /* WAVE OFF */
                        waveOffLabel="Wave Off"
                        handleWaveOff={() => {
                          setConfigItem(item);
                          setSelectedId(item.odac_id);
                          setWaveOffModel(true);
                        }}
                        /* CHANGE LIMIT */
                        changeLimitLabel="Change Limit"
                        handleChangeLimit={() => {
                          setConfigItem(item);
                          setUpdateConfig(true);
                          setConfigModel(true);
                        }}
                      />
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={odAccountHeader.length}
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

export default OdAccount;
