import StatusButton from "@/component/Status";
import Switchbutton from "@/component/Switchbutton";
import useGetData from "@/lib/hooks/useGetData";
import Image from "next/image";
import React, { useState } from "react";
import TableHeader from "@/component/table/TableHeader";
import TableRows from "@/component/table/TableRows";
import { FaGripLines } from "react-icons/fa";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import TableResponsive from "@/component/table/TableResponsive";
import { handelToggel } from "@/component/aipcalls/Submit";
import { Globalcontext } from "@/global/GlobalContext";
import MainLoader from "@/component/loaders/MainLoader";
import Pagination from "@/component/Pagination";
import toast from "react-hot-toast";
import ToogelAlertModel from "@/component/toggel/ToogelAlertModel";
import NoData from "@/component/nodata/NoData";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const bannerHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "image", width: "w-[170px]" },
  { label: "title" },
  { label: "description" },
  // { label: "Status", width: "w-[130px]" },
  { label: "on / off", width: "w-[95px]" },
  { label: "action", width: "w-[50px]" },
];

function BannerTable({
  page_size,
  updateBanner,
  setUpdateBanner,
  setBannerItem,
  setBannerId,
  tableSearch,
  bannerId,
}: any) {
  // const [pageNumber, setPageNumber] = useState(1);
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [alertModel, setAlertModel] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [actionOpen, setActionOpen] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);

  const {
    data: bannerdata,
    setData,
    tableLoader,
    // page_size,
    setPage_size,
    pageNumber,
    setPageNumber,
    setTableSearch,
    totalItems,
    totalPages,
    dataSize,
  }: any = useGetDataWithPage({
    url: "web_portal/banners/",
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
            item.banner_id === id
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
      } else if (toggelValue?.st === "fail") {
        setAlertModel(true);
        setAlertMessage(toggelValue?.msg);
      }
    }
  };
  return (
    <>
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={bannerId}
        deleteUrl="web_portal/banners/"
        idKey={"banner_id"}
      />
      {alertModel && (
        <ToogelAlertModel
          deactiveMsg={
            bannerdata?.filter((e: any) => e.is_deactive !== true)
              .length === 1
              ? "dectivation failed!"
              : ""
          }
          setAlertModel={setAlertModel}
          aleertModel={alertModel}
          alertMessage={alertMessage}
        />
      )}
      <TableResponsive>
        {tableLoader ? (
          <MainLoader />
        ) : (
          <>
            <>
              <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-44px)] w-full">
                <table className="w-full ">
                  <thead
                    className="bg-[--background] sticky top-0 "
                    style={{ zIndex: 1 }}
                  >
                    <tr className="border-b border-[--border]">
                      <th className="tblheader w-[30px]">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          value=""
                          className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                        />
                      </th>
                      {bannerHeader.map((value, thIndex) => (
                        <TableHeader
                          value={value}
                          key={thIndex}
                          thIndex={thIndex}
                          totalHeaders={bannerHeader.length}
                          action={true}
                        />
                      ))}
                    </tr>
                  </thead>
                  {bannerdata?.length > 0 ? (
                    <tbody>
                      {bannerdata?.map((item: any, index: number) => (
                        <>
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
                              item.banner_id,

                              <div
                                className=" flex justify-start"
                                key={item.banner_id}
                              >
                                <Image
                                  src={`${item.image_for_web}`}
                                  width={100}
                                  height={100}
                                  alt=""
                                  className="w-[100px] max-h-[30px]"
                                />
                              </div>,
                              // item.image_for_web_size,
                              item.title,
                              item?.description?.length > 60
                                ? item.description.slice(0, 60) + "..."
                                : item.description,
                              // <StatusButton
                              //   statusbar={item.status
                              //     .replace(/\s+/g, "")
                              //     .toUpperCase()}
                              //   key={item.banner_id}
                              // />,
                              <div
                                className="flex justify-center items-center"
                                key={item.banner_id}
                                onClick={() => !item.is_deactive}
                              >
                                <Switchbutton
                                  id={item.banner_id}
                                  isdeactive={item.is_deactive}
                                  toggelclick={() =>
                                    handelTooggel(
                                      item.banner_id,
                                      item.is_deactive,
                                      "web_portal/banners/",
                                      "banner_id"
                                    )
                                  }
                                />
                              </div>,
                              <div
                                className="cursor-pointer relative flex justify-center"
                                key={item.banner_id}
                                onClick={() => {
                                  setActionDorpDown(item.banner_id);
                                  // if (!deleteModel) {
                                  setActionOpen(!actionOpen);
                                  // }
                                }}
                              >
                                {/* <MdMoreHoriz className="text-font16 text-center font-bold flex justify-center" /> */}
                                <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                                {actionDropDown === item.banner_id &&
                                  actionOpen && (
                                    <ActionDropDown
                                      setActionDorpDown={setActionDorpDown}
                                      actionDropDown={actionDropDown}
                                      setUpdateModal={setUpdateBanner}
                                      updateModal={updateBanner}
                                      setId={setBannerId}
                                      id={item.banner_id}
                                      item={item}
                                      setItem={setBannerItem}
                                      updateLabel="edit"
                                      deleteLabel="delete"
                                      setDeleteModel={setDeleteModel}
                                      deleteModel={deleteModel}
                                      deleteUrl="web_portal/banners/"
                                      idKey="banner_id"
                                    />
                                  )}
                              </div>,
                            ].map((cell, cellIndex) => (
                              <TableRows
                                key={cellIndex}
                                cell={cell}
                                thIndex={cellIndex}
                                totalHeaders={bannerHeader.length}
                                action={true}
                              />
                            ))}
                          </tr>
                        </>
                      ))}
                    </tbody>
                  ) : (
                    <tbody className="inset-0 flex justify-center items-center absolute h-full">
                      <tr>
                        <td
                          colSpan={bannerHeader.length + 1}
                          className="text-center "
                        >
                          <NoData />
                        </td>
                      </tr>
                    </tbody>
                  )}
                </table>
              </div>
              <Pagination
                page_size={dataSize}
                totalcount={totalItems}
                totalPages={totalPages}
                pageNumber={pageNumber}
                setPageNumber={setPageNumber}
              />
            </>
          </>
        )}
      </TableResponsive>{" "}
    </>
  );
}

export default BannerTable;
