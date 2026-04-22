"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import Sorting from "@/component/sorting/shorting";
import TableWrapper from "@/component/table/TableBodyWrapper";
import TableRows from "@/component/table/TableRows";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetData from "@/lib/hooks/useGetData";
import { useState } from "react";
import { FaGripLines } from "react-icons/fa6";
import ChargesModel from "./ChargesModel";
import Pagination from "@/component/Pagination";

const adminHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "oc name" },
  { label: "charge type" },
  { label: "charge" },
  { label: "hsn / sac" },
  { label: "action", width: "w-[50px]" },
];

const OtherCharges = () => {
  const [optionSelect, setOptionSelect] = useState("select...");
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const [chargesModel, setChargesModel] = useState(false);
  const [chargeItem, setChargeItem] = useState({});
  const [itemId, setItemId] = useState();

  const {
    data: chargesData,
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
  }: any = useGetData({
    url: "control_panel/admin/other/charges/",
  });

  return (
    <>
      <ChargesModel
        setModel={setChargesModel}
        model={chargesModel}
        chargeItem={chargeItem}
        itemId={itemId}
      />
      <Maincontent>
        <Breadcurm
          title="Other Charges"
          mainlink="other charges "
          urlbtn={chargesData?.length == -1 ? "Create Charge" : ""}
          url=""
        />

        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          setOptionSelect={setOptionSelect}
          optionSelect={optionSelect}
          tableSearch={tableSearch}
          setTableSearch={setTableSearch}
        />

        <WithoutTabTableRes>
          <TableWrapper
            loader={tableLoader}
            Header={adminHeader as any}
            dataLength={chargesData?.data?.results?.length}
          >
            {chargesData?.data?.results?.map((item: any, index: number) => {
              return (
                <tr key={index} className="!border-b border-[--border]">
                  <th className="tblheader">
                    <input
                      id="default-checkbox"
                      type="checkbox"
                      value=""
                      className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                    />
                  </th>

                  {[
                    item.oc_id,
                    item.oc_name,
                    item.charge_type
                      ? item.charge_type === "is_percent"
                        ? "Percentage"
                        : "Fixed"
                      : "-",
                    item.charge,
                    item.hsn_sac,
                    <div
                      className="cursor-pointer relative flex justify-center"
                      key={item.oc_id}
                      onClick={() => {
                        setActionDorpDown(item.oc_id);
                        setActionOpen(!actionOpen);
                      }}
                    >
                      <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />

                      {actionDropDown === item.oc_id && actionOpen && (
                        <ActionDropDown
                          setActionDorpDown={setActionDorpDown}
                          actionDropDown={actionDropDown}
                          setUpdateModal={setChargesModel}
                          updateModal={chargesModel}
                          setItem={setChargeItem}
                          item={item}
                          id={item.oc_id}
                          setId={setItemId}
                          updateLabel="edit"
                          updateUrl={`admin/updateprofile/${item.oc_id}`}
                          idKey="oc_id"
                        />
                      )}
                    </div>,
                  ].map((cell, cellIndex) => (
                    <TableRows
                      key={cellIndex}
                      cell={cell}
                      thIndex={cellIndex}
                      totalHeaders={adminHeader.length}
                      action={true}
                    />
                  ))}
                </tr>
              );
            })}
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
};

export default OtherCharges;
