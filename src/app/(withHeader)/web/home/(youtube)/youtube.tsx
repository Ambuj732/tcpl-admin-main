"use client";
import React, { useState } from "react";
import StatusButton from "@/component/Status";
import Image from "next/image";
import Switchbutton from "@/component/Switchbutton";
import TableResponsive from "@/component/table/TableResponsive";
import TableHeader from "@/component/table/TableHeader";
import useGetData from "@/lib/hooks/useGetData";
import { Globalcontext } from "@/global/GlobalContext";
import { FaGripLines } from "react-icons/fa";
import TableRows from "@/component/table/TableRows";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import Pagination from "@/component/Pagination";
import MainLoader from "@/component/loaders/MainLoader";
import YouTubeAlertModel from "./YouTubeAlertModel";
import ToogelAlertModel from "@/component/toggel/ToogelAlertModel";
import NoData from "@/component/nodata/NoData";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const youTubeHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "Thumbnail Image", width: "w-[170px]" },
  { label: "youTube title" },
  { label: "YouTube Link" },
  // { label: "Status", width: "w-[130px]" },
  { label: "on / off", width: "w-[95px]" },
  { label: "action", width: "w-[50px]" },
];
function Youtube({
  page_size,
  updateYouTube,
  setUpdateYouTube,
  setYouTubeItem,
  youTubeId,
  setYouTubeId,
  tableSearch,
}: any) {
  // const [pageNumber, setPageNumber] = useState(1);
  const { loading } = Globalcontext();
  const [alertModel, setAlertModel] = useState(false);
  const [youTubeActiveModel, setYouTubeActiveModel] = useState(false);
  const [youTubeDeactiveId, setYouTubeDeactiveId] = useState(0);
  const [youTubeDeactive, setYouTubeDeactive] = useState("");
  const [actionDropDown, setActionDorpDown] = useState();
  const [actionOpen, setActionOpen] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);
  const {
    data: youTubeData,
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
    url: "web_portal/youtubevideo/",
    payload: {
      page_size: page_size,
      // page_number: pageNumber,
      search: tableSearch.trim(),
      // purchase_id: searchedId,
    },
    refresh: page_size || tableSearch,
    serarchvalue: tableSearch,
    // refresh: tableSearch,
  });
  const handelTooggel = async (id: any, isdeactive: any) => {
    if (isdeactive === false) {
      setYouTubeActiveModel(!youTubeActiveModel);
    } else {
      setAlertModel(!alertModel);
      setYouTubeDeactiveId(id);
      setYouTubeDeactive(isdeactive);
    }
  };
  return (
    <>
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={youTubeId}
        deleteUrl="web_portal/youtubevideo/"
        idKey="youtubevideo_id"
      />
      {alertModel && (
        <YouTubeAlertModel
          setAlertModel={setAlertModel}
          aleertModel={alertModel}
          id={youTubeDeactiveId}
          isdeactive={youTubeDeactive}
          setData={setData}
          // alertMessage={alertMessage}id:
        />
      )}
      {youTubeActiveModel && (
        <ToogelAlertModel
          setAlertModel={setYouTubeActiveModel}
          aleertModel={youTubeActiveModel}
          deactiveMsg="dectivation failed!"
          alertMessage="Unable to deactivate the current video. Please activate another video."
        />
      )}
      <TableResponsive>
        <TableWrapper
          loader={tableLoader}
          Header={youTubeHeader as headerProps[]}
          dataLength={dataSize}
        >
          {youTubeData?.map((item: any, index: number) => (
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
                item.youtubevideo_id,
                <div className=" flex justify-start" key={item.youtubevideo_id}>
                  <Image
                    src={`${item.youtube_thumbnail_image}`}
                    width={100}
                    height={100}
                    alt=""
                    className="w-[100px] max-h-[30px]"
                  />
                </div>,
                // item.image_for_web_size,
                item?.video_title.length > 40
                  ? item?.video_title?.slice(0, 40) + "..."
                  : item.video_title,
                item.youtube_link,
                // <StatusButton
                //   statusbar={item.status
                //     .replace(/\s+/g, "")
                //     .toUpperCase()}
                //   key={item.youtubevideo_id}
                // />,
                <div
                  className="flex justify-center items-center"
                  key={item.youtubevideo_id}
                  onClick={() => !item.is_deactive}
                >
                  <Switchbutton
                    id={item.youtubevideo_id}
                    isdeactive={item.is_deactive}
                    toggelclick={() =>
                      handelTooggel(item.youtubevideo_id, item.is_deactive)
                    }
                  />
                </div>,
                <div
                  className="cursor-pointer relative flex justify-center"
                  key={item.youtubevideo_id}
                  onClick={() => {
                    setActionDorpDown(item.youtubevideo_id);
                    setActionOpen(!actionOpen);
                  }}
                >
                  <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                  {actionDropDown === item.youtubevideo_id && actionOpen && (
                    <ActionDropDown
                      setActionDorpDown={setActionDorpDown}
                      actionDropDown={actionDropDown}
                      setUpdateModal={setUpdateYouTube}
                      updateModal={updateYouTube}
                      setId={setYouTubeId}
                      id={item.youtubevideo_id}
                      item={item}
                      setItem={setYouTubeItem}
                      updateLabel="edit"
                      deleteLabel="delete"
                      setDeleteModel={setDeleteModel}
                      deleteModel={deleteModel}
                      deleteUrl="web_portal/youtubevideo/"
                      idKey="youtubevideo_id"
                    />
                  )}
                </div>,
              ].map((cell, cellIndex) => (
                <TableRows
                  key={cellIndex}
                  cell={cell}
                  thIndex={cellIndex}
                  totalHeaders={youTubeHeader.length}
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
    </>
  );
}

export default Youtube;

{
  /* {tableLoader ? (
  <MainLoader />
) : (
  <>
    {youTubeData?.data?.results?.length > 0 ? (
      <>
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
                {youTubeHeader.map((value, thIndex) => (
                  <TableHeader
                    value={value}
                    key={thIndex}
                    thIndex={thIndex}
                    totalHeaders={youTubeHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {youTubeData?.data?.results?.map(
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
                      item.youtubevideo_id,
                      <div
                        className=" flex justify-start"
                        key={item.youtubevideo_id}
                      >
                        <Image
                          src={`${item.youtube_thumbnail_image}`}
                          width={100}
                          height={100}
                          alt=""
                          className="w-[100px] max-h-[30px]"
                        />
                      </div>,
                      // item.image_for_web_size,
                      item?.video_title.length > 40
                        ? item?.video_title?.slice(0, 40) + "..."
                        : item.video_title,
                      item.youtube_link,
                      // <StatusButton
                      //   statusbar={item.status
                      //     .replace(/\s+/g, "")
                      //     .toUpperCase()}
                      //   key={item.youtubevideo_id}
                      // />,
                      <div
                        className="flex justify-center items-center"
                        key={item.youtubevideo_id}
                        onClick={() => !item.is_deactive}
                      >
                        <Switchbutton
                          id={item.youtubevideo_id}
                          isdeactive={item.is_deactive}
                          toggelclick={() =>
                            handelTooggel(
                              item.youtubevideo_id,
                              item.is_deactive
                            )
                          }
                        />
                      </div>,
                      <div
                        className="cursor-pointer relative flex justify-center"
                        key={item.youtubevideo_id}
                        onClick={() => {
                          setActionDorpDown(item.youtubevideo_id);
                          setActionOpen(!actionOpen);
                        }}
                      >
                        <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                        {actionDropDown === item.youtubevideo_id &&
                          actionOpen && (
                            <ActionDropDown
                              setActionDorpDown={setActionDorpDown}
                              actionDropDown={actionDropDown}
                              setUpdateModal={setUpdateYouTube}
                              updateModal={updateYouTube}
                              setId={setYouTubeId}
                              id={item.youtubevideo_id}
                              item={item}
                              setItem={setYouTubeItem}
                              updateLabel="edit"
                              deleteLabel="delete"
                              setDeleteModel={setDeleteModel}
                              deleteModel={deleteModel}
                              deleteUrl="web_portal/youtubevideo/"
                              idKey="youtubevideo_id"
                            />
                          )}
                      </div>,
                    ].map((cell, cellIndex) => (
                      <TableRows
                        key={cellIndex}
                        cell={cell}
                        thIndex={cellIndex}
                        totalHeaders={youTubeHeader.length}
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
