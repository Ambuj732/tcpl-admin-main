"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import StatusButton from "@/component/Status";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import { useState } from "react";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import TableRows from "@/component/table/TableRows";
import { Globalcontext } from "@/global/GlobalContext";
import { FaGripLines } from "react-icons/fa6";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import ApproveModel from "@/component/dropdowns/ApproveModel";
import RejectModel from "@/component/dropdowns/RejectModel";
import toast from "react-hot-toast";
import { handelApprove, handelReject } from "@/component/aipcalls/Submit";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { requestSchema } from "@/component/validation/schema/OdSchema";
import { yupResolver } from "@hookform/resolvers/yup";

type Inputs = yup.InferType<typeof requestSchema>;

const requestHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "created at" },
  { label: "name" },
  { label: "contact no" },
  { label: "fee id" },
  { label: "description" },
  { label: "status", width: "w-[50px]" },
  { label: "action", width: "w-[50px]" },
];

function Request() {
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
  const [approveModel, setApproveModel] = useState(false);
  const [rejectModel, setRejectModel] = useState(false);
  const [id, setId] = useState(0);

  const {
    data: requestdata,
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
    url: "control_panel/over-draft/request/",
    // payload: {
    //   page_size: page_size,
    //   page_number: pageNumber,
    //   search: tableSearch.trim(),
    //   // purchase_id: searchedId,
    // },
    // refresh: pageNumber,
    // serarchvalue: tableSearch,
  });

  const {
    register,
    reset,
    formState: { errors },
    getValues,
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(requestSchema),
  });

  const handleTabClick = () => {
    setUpdateConfig(false);
    setConfigItem({});
    setConfigModel(true);
  };

  const handleApprove = async () => {
    const limit = getValues("credit_limit");

    const success: any = await handelApprove({
      url: "control_panel/over-draft/request/",
      payload: {
        odac_id: id,
        request_status: "APPROVED",
        credit_limit: Number(limit),
      },
    });

    console.log("success::: ", success);
    if (success.st === true) {
      toast.success(success.msg);
      setApproveModel(false);
      setReload(success);
      reset();
    } else {
      toast.error(success.msg);
    }
  };

  const handleReject = async () => {
    const reject: any = await handelReject({
      url: "control_panel/over-draft/request/",
      payload: {
        odac_id: id,
        request_status: "REJECTED",
        description: getValues("description"),
      },
    });
    console.log("reject::: ", reject);

    if (reject.st === true) {
      toast.success(reject.msg);
      setRejectModel(false);
      setReload(reject);
      reset();
    } else {
      toast.error(reject.msg);
    }
  };

  return (
    <>
      <ApproveModel
        open={approveModel}
        setOpen={setApproveModel}
        title="Approve Request"
        message="Please enter credit limit"
        onApprove={handleApprove}
        errors={errors}
        register={register}
        getValues={getValues}
        reset={reset}
      />

      <RejectModel
        open={rejectModel}
        setOpen={setRejectModel}
        title="Reject Request"
        message="Please provide a reason for rejection"
        onReject={handleReject}
        errors={errors}
        register={register}
        getValues={getValues}
        reset={reset}
      />
      <Maincontent>
        <Breadcurm
          title="OD System Request"
          mainlink="Masters / "
          thirdlink="OD System Request"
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
            Header={requestHeader as headerProps[]}
            dataLength={dataSize}
          >
            {requestdata?.map((item: any, index: number) => (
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
                  item.odr_id,
                  item.created_at,
                  item.user_name,
                  item.contact_no,
                  item.fee_id,
                  item.description,
                  <StatusButton
                    statusbar={item.status.replace(/\s+/g, "").toUpperCase()}
                    key={item.odr_id}
                  />,
                  <div
                    className={`cursor-pointer relative flex justify-center ${
                      ["APPROVED", "REJECTED"].includes(item.status)
                        ? "!cursor-not-allowed"
                        : ""
                    }`}
                    key={item.odr_id}
                    onClick={() => {
                      if (!["APPROVED", "REJECTED"].includes(item.status)) {
                        if (actionDropDown === item.odr_id) {
                          setActionOpen(!actionOpen);
                        } else {
                          setActionDorpDown(item.odr_id);
                          setActionOpen(true);
                        }
                      }
                    }}
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.odr_id && actionOpen && (
                      <ActionDropDown
                        actionDropDown={actionDropDown}
                        setActionDorpDown={setActionDorpDown}
                        id={item.odr_id}
                        item={item}
                        approveLabel="Approve"
                        rejectLabel="Reject"
                        approveModel={approveModel}
                        setApproveModel={setApproveModel}
                        rejectModel={rejectModel}
                        setRejectModel={setRejectModel}
                        setId={setId}
                      />
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={requestHeader.length}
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

export default Request;
