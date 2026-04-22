"use client";
import { handelToggel } from "@/component/aipcalls/Submit";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import Switchbutton from "@/component/Switchbutton";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import TableResponsive from "@/component/table/TableResponsive";
import TableRows from "@/component/table/TableRows";
import { Globalcontext } from "@/global/GlobalContext";
import useGetData from "@/lib/hooks/useGetData";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaGripLines } from "react-icons/fa";

const serviceGroupHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "title" },
  { label: "description" },
  // { label: "Status", width: "w-[130px]" },
  { label: "on / off", width: "w-[95px]" },
  { label: "action", width: "w-[50px]" },
];

function Servicegroup({
  page_size,
  setPage_size,
  optionSelect,
  setOptionSelect,
  updateServiceGroup,
  setUpdateServiceGroup,
  setServiceGroupItem,
  updateServiceGroupId,
  setServiceGroupId,
  tableSearch,
  setTableSearch,
}: any) {
  // const [pageNumber, setPageNumber] = useState(1);
  const { setReload, loading } = Globalcontext();
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);

  const {
    data: ServicegroupData,
    setData,
    tableLoader,
    // page_size,
    // setPage_size,
    pageNumber,
    setPageNumber,
    // setTableSearch,
    totalItems,
    totalPages,
    dataSize,
  }: any = useGetDataWithPage({
    url: "web_portal/service_group/",
    payload: {
      page_size: page_size,
      // page_number: pageNumber,
      search: tableSearch.trim(),
      // purchase_id: searchedId,
    },
    refresh: page_size,
    serarchvalue: tableSearch,
  });
  const handelTooggel = async (
    id: any,
    isdeactive: any,
    url: any,
    key: any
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
            item.servicegroup_id === id
              ? { ...item, is_deactive: !item.is_deactive }
              : item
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
        id={updateServiceGroupId}
        deleteUrl="web_portal/service_group/"
        idKey="servicegroup_id"
      />
      <Sorting
        page_size={page_size}
        setPage_size={setPage_size}
        setOptionSelect={setOptionSelect}
        optionSelect={optionSelect}
        setTableSearch={setTableSearch}
        tableSearch={tableSearch}
      />
      <TableResponsive>
        <TableWrapper
          loader={tableLoader}
          Header={serviceGroupHeader as headerProps[]}
          dataLength={dataSize}
        >
          {" "}
          {ServicegroupData?.map((item: any, index: number) => (
            <tr key={index} className="!border-b border-[--border]">
              <th className="">
                <input
                  id="default-checkbox"
                  type="checkbox"
                  value=""
                  className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                />
              </th>
              {[
                item.servicegroup_id,
                item.group_name,
                item?.description?.length > 60
                  ? item.description.slice(0, 60) + "..."
                  : item.description,
                // <StatusButton
                //   statusbar={item.status
                //     .replace(/\s+/g, "")
                //     .toUpperCase()}
                //   key={item.servicegroup_id}
                // />,
                <div
                  className="flex justify-center items-center"
                  key={item.servicegroup_id}
                  onClick={() => !item.is_deactive}
                >
                  <Switchbutton
                    id={item.servicegroup_id}
                    isdeactive={item.is_deactive}
                    toggelclick={() =>
                      handelTooggel(
                        item.servicegroup_id,
                        item.is_deactive,
                        "web_portal/service_group/",
                        "servicegroup_id "
                      )
                    }
                  />
                </div>,
                <div
                  className="cursor-pointer relative flex justify-center"
                  key={item.servicegroup_id}
                  onClick={() => {
                    setActionDorpDown(item.servicegroup_id);
                    setActionOpen(!actionOpen);
                  }}
                >
                  <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                  {actionDropDown === item.servicegroup_id && actionOpen && (
                    <ActionDropDown
                      setActionDorpDown={setActionDorpDown}
                      actionDropDown={actionDropDown}
                      setUpdateModal={setUpdateServiceGroup}
                      updateModal={updateServiceGroup}
                      setId={setServiceGroupId}
                      id={item.servicegroup_id}
                      item={item}
                      setItem={setServiceGroupItem}
                      updateLabel="edit"
                      deleteLabel="delete"
                      setDeleteModel={setDeleteModel}
                      deleteModel={deleteModel}
                      deleteUrl="web_portal/service_group/"
                      idKey="servicegroup_id"
                    />
                  )}
                </div>,
              ].map((cell, cellIndex) => (
                <TableRows
                  key={cellIndex}
                  cell={cell}
                  thIndex={cellIndex}
                  totalHeaders={serviceGroupHeader.length}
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
      </TableResponsive>
      {/* <Pagination /> */}
    </>
  );
}

export default Servicegroup;
{
  /* {tableLoader ? (
  <MainLoader />
) : (
  <>
    {" "}
    {ServicegroupData?.data?.results?.length > 0 ? (
      <>
        {" "}
        <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-44px)] w-full">
          <table className="w-full border-collapse relative">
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
                {serviceGroupHeader.map((value, thIndex) => (
                  <TableHeader
                    value={value}
                    key={thIndex}
                    thIndex={thIndex}
                    totalHeaders={serviceGroupHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {ServicegroupData?.data?.results?.map(
                (item: any, index: number) => (
                  <tr
                    key={index}
                    className="border-b border-[--border]"
                  >
                    <th className="">
                      <input
                        id="default-checkbox"
                        type="checkbox"
                        value=""
                        className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                      />
                    </th>
                    {[
                      item.servicegroup_id,
                      item.group_name,
                      item?.description?.length > 60
                        ? item.description.slice(0, 60) + "..."
                        : item.description,
                      // <StatusButton
                      //   statusbar={item.status
                      //     .replace(/\s+/g, "")
                      //     .toUpperCase()}
                      //   key={item.servicegroup_id}
                      // />,
                      <div
                        className="flex justify-center items-center"
                        key={item.servicegroup_id}
                        onClick={() => !item.is_deactive}
                      >
                        <Switchbutton
                          id={item.servicegroup_id}
                          isdeactive={item.is_deactive}
                          toggelclick={() =>
                            handelTooggel(
                              item.servicegroup_id,
                              item.is_deactive,
                              "web_portal/service_group/",
                              "servicegroup_id "
                            )
                          }
                        />
                      </div>,
                      <div
                        className="cursor-pointer relative flex justify-center"
                        key={item.servicegroup_id}
                        onClick={() => {
                          setActionDorpDown(item.servicegroup_id);
                          setActionOpen(!actionOpen);
                        }}
                      >
                        <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                        {actionDropDown === item.servicegroup_id &&
                          actionOpen && (
                            <ActionDropDown
                              setActionDorpDown={setActionDorpDown}
                              actionDropDown={actionDropDown}
                              setUpdateModal={setUpdateServiceGroup}
                              updateModal={updateServiceGroup}
                              setId={setServiceGroupId}
                              id={item.servicegroup_id}
                              item={item}
                              setItem={setServiceGroupItem}
                              updateLabel="edit"
                              deleteLabel="delete"
                              setDeleteModel={setDeleteModel}
                              deleteModel={deleteModel}
                              deleteUrl="web_portal/service_group/"
                              idKey="servicegroup_id"
                            />
                          )}
                      </div>,
                    ].map((cell, cellIndex) => (
                      <TableRows
                        key={cellIndex}
                        cell={cell}
                        thIndex={cellIndex}
                        totalHeaders={serviceGroupHeader.length}
                        action={true}
                      />
                    ))}
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>{" "}
      </>
    ) : (
      <NoData />
    )}
  </>
)} */
}
