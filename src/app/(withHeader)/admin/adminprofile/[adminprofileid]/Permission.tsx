import Sorting from "@/component/sorting/shorting";
import TableHeader from "@/component/table/TableHeader";
import React, { useEffect, useState } from "react";
import TableRows from "@/component/table/TableRows";
import NoData from "@/component/nodata/NoData";
import TableResponsive from "@/component/table/TableResponsive";
import { useParams } from "next/navigation";
import useGetDataByID from "@/lib/hooks/useGetDataById";
import SwitchToggleButton from "@/component/table/SwitchToggleButton";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import { FaGripLines } from "react-icons/fa6";
import UpdateRateModel from "./UpdateRateModel";
import { Globalcontext } from "@/global/GlobalContext";
import Model from "@/component/Model";
import { set } from "react-hook-form";
import EscapeKey from "@/component/Buttons/EscapeKey";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const serviceHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "Service Name" },
  { label: "Service Provider name" },
  { label: "hsn / sac" },
  { label: "Charges" },
  { label: "on / off", width: "w-[95px]" },
  { label: "action", width: "w-[50px]" },
];

const ChargeDetailsTable = ({
  charges,
  setChargesModel,
  chargesModel,
}: {
  charges: Record<string, any>;
  setChargesModel: React.Dispatch<React.SetStateAction<boolean>>;
  chargesModel: boolean;
}) => {
  useEffect(() => {
    if (chargesModel) {
      EscapeKey({
        Modal: chargesModel,
        onClose: () => {
          setChargesModel(false);
        },
      });
    }
  }, [chargesModel]);

  return (
    <Model
      model={chargesModel}
      modeltitle={` ${charges?.service_name || ""} ( ${
        charges?.provider_name || ""
      } ) Charges`}
      handleClose={() => setChargesModel(false)}
      className="max-w-[600px]"
    >
      {!charges || charges?.charges?.length === 0 ? (
        <div className="text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l text-center">
          No category data found
        </div>
      ) : (
        <table className="w-full border-collapse border-[--border] border p-4">
          <thead className="bg-[--bg-white]">
            <tr className="!border-b !border-[--border]">
              <th className="text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l">
                charge categoy
              </th>
              <th className="text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l">
                Charge Type
              </th>
              <th className="text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l">
                Rate Type
              </th>
              {charges[0]?.minimum > 0 && (
                <>
                  <th className="text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l">
                    Minimum
                  </th>
                  <th className="text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l">
                    Maximum
                  </th>
                </>
              )}
              <th className="text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l">
                Rate
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[--border]">
            {charges?.charges?.map((charge: any) => (
              <tr key={charge.charge_type}>
                <td className="text-center text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l px-4 py-[6px]">
                  {charge.charge_categoy === "to_provide"
                    ? "To Provide"
                    : "To us"}
                </td>
                <td className="text-center text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l px-4 py-[6px]">
                  {charge.charge_type}
                </td>
                <td className="text-center text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l px-4 py-[6px]">
                  {charge.rate_type}
                </td>
                {charge.minimum > 0 && (
                  <>
                    <td className="text-center text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l px-4 py-[6px]">
                      {charge.minimum}
                    </td>
                    <td className="text-center text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l px-4 py-[6px]">
                      {charge.maximum}
                    </td>
                  </>
                )}
                <td className="text-center text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l px-4 py-[6px]">
                  {charge.rate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Model>
  );
};

function Permission(name: any) {
  const [page_size, setPage_size] = useState(20);
  const [optionSelect, setOptionSelect] = useState("select...");
  const [toggleAlertModel, setToggleAlertModel] = useState(false);
  const [toggleAlertMessage, setToggleAlertMessage] = useState("");
  const [chargesItem, setChargesItem] = useState([]);
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [chargesId, setChargesId] = useState(0);
  const [updateCharges, setUpdateCharges] = useState(false);
  const [actionOpen, setActionOpen] = useState(false);
  const [chargesModel, setChargesModel] = useState(false);
  const [chargesModelItem, setChargesModelItem] = useState([]);

  const params = useParams();
  const { reload } = Globalcontext();

  const {
    data: partnerDataById,
    setData,
    tableLoader,
    dataSize,
    // page_size,
    // setPage_size,
    setTableSearch,
    totalItems,
    pageNumber,
    setPageNumber,
    totalPages,
    tableSearch,
  }: any = useGetDataWithPage({
    url: "control_panel/admin/serivce-charges/",
    payload: {
      page_number: 1,
      page_size: 100000,
      admin_id: params?.adminprofileid,
    },
  });
  // console.log("partnerDataById::: ", partnerDataById);

  // const { data: partnerDataById, setData }: any = useGetDataByID({
  //   url: "control_panel/admin/serivce-charges/",
  //   payload: {
  //     page_number: 1,
  //     page_size: 100000,
  //     admin_id: params?.adminprofileid,
  //   },
  //   refresh: reload,
  // });
  // console.log("partnerDataById::: ", partnerDataById);

  return (
    <>
      <ChargeDetailsTable
        charges={chargesModelItem}
        chargesModel={chargesModel}
        setChargesModel={setChargesModel}
      />
      <UpdateRateModel
        item={chargesItem}
        setItem={setChargesItem as any}
        model={updateCharges}
        setModel={setUpdateCharges}
        chargesId={chargesId}
      />
      <div className="w-full h-full">
        <div className=" w-full h-full ">
          <Sorting
            setPage_size={setPage_size}
            setOptionSelect={setOptionSelect}
            tableSearch={tableSearch}
            setTableSearch={setTableSearch}
          />
          <TableResponsive>
            <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-44px)] w-full">
              <table className="w-full border-collapse border-s-0 border-e-0">
                <thead className="bg-[--background] sticky top-0 z-[1]">
                  <tr className="border-b border-[--border]">
                    {serviceHeader.map((value, thIndex) => (
                      <TableHeader
                        value={value}
                        key={thIndex}
                        thIndex={thIndex}
                        totalHeaders={serviceHeader.length}
                        action={true}
                      />
                    ))}
                  </tr>
                </thead>
                {partnerDataById?.length > 0 ? (
                  <tbody>
                    {partnerDataById?.map((item: any, index: any) => {
                      return (
                        <tr
                          key={index}
                          className="!border-b !border-[--border] hover:bg-[--background]"
                        >
                          {[
                            item.custom_index,
                            item.service_name,
                            item.provider_name,
                            item.hsn_sac_code,
                            <div
                              key={item.sp_id}
                              className="cursor-pointer text-[--green] underline underline-offset-2 uppercase"
                              onClick={() => {
                                setChargesModelItem(item);
                                setChargesModel(true);
                              }}
                            >
                              view charges
                            </div>,
                            <SwitchToggleButton
                              key={item.sp_id}
                              id={item.sp_id}
                              idKey="sp_id"
                              url="control_panel/admin/serivce-charges/"
                              isdeactive={!item.is_user_service_provider}
                              setData={setData}
                              setToggleAlertModel={setToggleAlertModel}
                              setToggleAlertMessage={setToggleAlertMessage}
                              is_off={false}
                              adminId={params?.adminprofileid as string}
                              isDisabled={
                                !item?.releted_id === null ||
                                !item?.parent_id === null
                              }
                            />,
                            <div
                              className="cursor-pointer relative flex justify-center"
                              key={item.sp_id}
                              onClick={() => {
                                setActionDorpDown(item.sp_id);
                                setActionOpen(!actionOpen);
                              }}
                            >
                              <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                              {actionDropDown === item.sp_id &&
                                actionOpen &&
                                !item.is_global && (
                                  <ActionDropDown
                                    setActionDorpDown={setActionDorpDown}
                                    actionDropDown={actionDropDown}
                                    setUpdateModal={setUpdateCharges}
                                    updateModal={updateCharges}
                                    setId={setChargesId}
                                    id={item.sp_id}
                                    item={item.charges}
                                    setItem={setChargesItem}
                                    updateLabel="edit rate"
                                  />
                                )}
                            </div>,
                          ].map((cell, cellIndex) => (
                            <TableRows
                              key={cellIndex}
                              cell={cell}
                              thIndex={cellIndex}
                              totalHeaders={serviceHeader.length}
                              action={true}
                            />
                          ))}
                          {/* <div className="hidden group-hover:block min-h-[50px] lg:min-w-[600px] z-[1] absolute bg-[--white] rounded-md drop-shadow-lg top-0 left-0 lg:left-1/4 xl:left-1/3">
                          <ChargeDetailsTable charges={item} />
                        </div> */}
                        </tr>
                      );
                    })}
                  </tbody>
                ) : (
                  <tbody className="inset-0 flex justify-center items-center absolute h-full">
                    <tr>
                      <td
                        colSpan={serviceHeader.length + 1}
                        className="text-center "
                      >
                        <NoData />
                      </td>
                    </tr>
                  </tbody>
                )}
              </table>
            </div>
          </TableResponsive>
        </div>
      </div>
    </>
  );
}

export default Permission;
