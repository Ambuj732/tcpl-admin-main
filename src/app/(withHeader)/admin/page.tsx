"use client";
import Maincontent from "@/app/maincontent";
import { handelToggel } from "@/component/aipcalls/Submit";
import Breadcurm from "@/component/Breadcurm";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import MainLoader from "@/component/loaders/MainLoader";
import NoData from "@/component/nodata/NoData";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import StatusButton from "@/component/Status";
import Switchbutton from "@/component/Switchbutton";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import TableHeader from "@/component/table/TableHeader";
import TableRows from "@/component/table/TableRows";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import { Globalcontext } from "@/global/GlobalContext";
import useGetData from "@/lib/hooks/useGetData";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import Image from "next/image";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { FaGripLines } from "react-icons/fa6";

const adminHeader = [
  { label: "id", width: "w-[1%]" },
  // { label: "image" },
  { label: "name" },
  { label: "email" },
  { label: "number" },
  { label: "gst" },
  { label: "main balance" },
  { label: "cashin balance" },
  { label: "total balance" },
  { label: "Status", width: "w-[130px]" },
  { label: "on / off", width: "w-[95px]" },
  { label: "action", width: "w-[50px]" },
];

function AdminPage() {
  // const [page_size, setPage_size] = useState(20);
  // const [tableSearch, setTableSearch] = useState("");
  // const [pageNumber, setPageNumber] = useState(1);
  const [optionSelect, setOptionSelect] = useState("select...");
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const [adminId, setAdminId] = useState(0);
  const [deleteModel, setDeleteModel] = useState(false);

  const {
    data: adminData,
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
    url: "control_panel/SaAdmin/",
    // payload: {
    //   page_size: page_size,
    //   page_number: pageNumber,
    //   search: tableSearch.trim(),
    //   // purchase_id: searchedId,
    // },
    // refresh: pageNumber,
    // re_refresh: page_size,
    // serarchvalue: tableSearch,
  });
  console.log("adminData::: ", adminData);

  const handelTooggel = async (
    id: any,
    isdeactive: any,
    url: any,
    key: any,
  ) => {
    const toggelValue = await handelToggel({
      id: id,
      isdeactive: !isdeactive,
      url: url,
      idKey: key,
    });
    if (toggelValue) {
      if (toggelValue?.st === true) {
        toast.success(toggelValue?.msg);
        setData((prevData: any) => {
          const updatedResults = prevData?.map((item: any) =>
            item?.admin_id === id
              ? { ...item, is_deactive: !item?.is_deactive }
              : item,
          );

          return updatedResults;
          // return {
          //   ...prevData,
          //   data: {
          //     ...prevData.data,
          //     results: updatedResults,
          //   },
          // };
        });
      }
    }
  };

  return (
    <>
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={adminId}
        deleteUrl="control_panel/SaAdmin/"
        idKey="admin_id"
      />
      <Maincontent>
        <Breadcurm
          title="Admin"
          mainlink="Admin"
          urlbtn={"Create Admin"}
          url="/admin/create_admin"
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
            Header={adminHeader as headerProps[]}
            dataLength={dataSize}
          >
            {adminData?.map((item: any, index: number) => (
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
                  item?.admin_id,
                  // <div
                  //   className=" flex justify-start w-[30px] h-[30px] rounded-full"
                  //   key={item?.profile_image}
                  // >
                  //   {item?.profile_image ? (
                  //     <Image
                  //       src={`${item?.profile_image}`}
                  //       width={100}
                  //       height={100}
                  //       alt=""
                  //       className="rounded-full"
                  //     />
                  //   ) : (
                  //     <span className="-tracking-[0.12em]">--</span>
                  //   )}
                  // </div>,
                  item?.name,
                  item?.email,
                  item?.contact_no,
                  item?.gst_number,
                  Number(item?.main_balance ?? 0).toFixed(2),
                  Number(item?.cashin_balance ?? 0).toFixed(2),
                  Number(item?.total_balance ?? 0).toFixed(2),
                  <StatusButton
                    statusbar={item?.status.replace(/\s+/g, "").toUpperCase()}
                    key={item?.admin_id}
                  />,
                  <div
                    className="flex justify-center items-center"
                    key={item?.admin_id}
                    onClick={() => !item?.is_deactive}
                  >
                    <Switchbutton
                      id={item?.admin_id}
                      isdeactive={item?.is_deactive}
                      toggelclick={() =>
                        handelTooggel(
                          item?.admin_id,
                          item?.is_deactive,
                          "control_panel/SaAdmin/",
                          "admin_id",
                        )
                      }
                    />
                  </div>,
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item?.admin_id}
                    onClick={() => {
                      setActionDorpDown(item?.admin_id);
                      setActionOpen(!actionOpen);
                    }}
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item?.admin_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        id={item?.admin_id}
                        setDeleteModel={setDeleteModel}
                        deleteModel={deleteModel}
                        setId={setAdminId}
                        // item={item}
                        viewUrlLabel="view"
                        viewUrl={`admin/adminprofile/${item?.admin_id}`}
                        // updateUrlLabel="edit"
                        updateUrl={`admin/updateprofile/${item?.admin_id}`}
                        deleteLabel="delete"
                        deleteUrl="control_panel/SaAdmin/"
                        idKey="admin_id"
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

export default AdminPage;

{
  /* {tableLoader ? (
  <MainLoader />
) : (
  <>
    {adminData?.data?.results?.length > 0 ? (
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
                {adminHeader.map((value, thIndex) => (
                  <TableHeader
                    value={value}
                    key={thIndex}
                    thIndex={thIndex}
                    totalHeaders={adminHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {adminData?.data?.results?.map(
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
                      item?.admin_id,
                      <div
                        className=" flex justify-start w-[30px] h-[30px] rounded-full"
                        key={item?.profile_image}
                      >
                        {item?.profile_image ? (
                          <Image
                            src={`${item?.profile_image}`}
                            width={100}
                            height={100}
                            alt=""
                            className="rounded-full"
                          />
                        ) : (
                          <span className="-tracking-[0.12em]">
                            --
                          </span>
                        )}
                      </div>,
                      item?.name,
                      item?.email,
                      item?.contact_no,
                      item?.gst_number,
                      // <StatusButton
                      //   statusbar={item?.status
                      //     .replace(/\s+/g, "")
                      //     .toUpperCase()}
                      //   key={item?.admin_id}
                      // />,
                      <div
                        className="flex justify-center items-center"
                        key={item?.admin_id}
                        onClick={() => !item?.is_deactive}
                      >
                        <Switchbutton
                          id={item?.admin_id}
                          isdeactive={item?.is_deactive}
                          toggelclick={() =>
                            handelTooggel(
                              item?.admin_id,
                              item?.is_deactive,
                              "control_panel/SaAdmin/",
                              "admin_id"
                            )
                          }
                        />
                      </div>,
                      <div
                        className="cursor-pointer relative flex justify-center"
                        key={item?.admin_id}
                        onClick={() => {
                          setActionDorpDown(item?.admin_id);
                          setActionOpen(!actionOpen);
                        }}
                      >
                        <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                        {actionDropDown === item?.admin_id &&
                          actionOpen && (
                            <ActionDropDown
                              setActionDorpDown={setActionDorpDown}
                              actionDropDown={actionDropDown}
                              id={item?.admin_id}
                              setDeleteModel={setDeleteModel}
                              deleteModel={deleteModel}
                              setId={setAdminId}
                              // item={item}
                              viewUrlLabel="view"
                              viewUrl={`admin/adminprofile/${item?.admin_id}`}
                              // updateUrlLabel="edit"
                              updateUrl={`admin/updateprofile/${item?.admin_id}`}
                              deleteLabel="delete"
                              deleteUrl="control_panel/SaAdmin/"
                              idKey="admin_id"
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
