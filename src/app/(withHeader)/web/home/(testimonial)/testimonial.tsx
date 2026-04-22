"use client";
import React, { useState } from "react";
import StatusButton from "@/component/Status";
import Switchbutton from "@/component/Switchbutton";
import TableHeader from "@/component/table/TableHeader";
import useGetData from "@/lib/hooks/useGetData";
import { FaGripLines } from "react-icons/fa";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import TableRows from "@/component/table/TableRows";
import { Globalcontext } from "@/global/GlobalContext";
import TableResponsive from "@/component/table/TableResponsive";
import MainLoader from "@/component/loaders/MainLoader";
import Pagination from "@/component/Pagination";
import toast from "react-hot-toast";
import ToogelAlertModel from "@/component/toggel/ToogelAlertModel";
import { handelToggel } from "@/component/aipcalls/Submit";
import NoData from "@/component/nodata/NoData";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const testimonialHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "name" },
  { label: "email" },
  { label: "Testimonials Title" },
  { label: "comments" },
  // { label: "Status", width: "w-[130px]" },
  { label: "on / off", width: "w-[95px]" },
  { label: "action", width: "w-[50px]" },
];

function Testimonial({
  page_size,
  updateTestimonial,
  setUpdateTestimonial,
  setTestimonialItem,
  testimonialId,
  setTestimonialId,
  tableSearch,
}: any) {
  // const [pageNumber, setPageNumber] = useState(1);
  const [actionDropDown, setActionDorpDown] = useState(0);
  const { setReload, loading } = Globalcontext();
  const [alertModel, setAlertModel] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [actionOpen, setActionOpen] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);

  const {
    data: TestimonialData,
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
    url: "web_portal/testimonials/",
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
            item.testimonial_id === id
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
        id={testimonialId}
        deleteUrl="web_portal/testimonials/"
        idKey="testimonial_id"
      />
      {alertModel && (
        <ToogelAlertModel
          deactiveMsg={
            TestimonialData?.filter((e: any) => e.is_deactive !== true)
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
        <TableWrapper
          loader={tableLoader}
          Header={testimonialHeader as headerProps[]}
          dataLength={dataSize}
        >
          {" "}
          {TestimonialData?.map((item: any, index: number) => (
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
                item.testimonial_id,
                item.name,
                item.email,
                item.title,
                item.comments.length > 60
                  ? item?.comments?.slice(0, 60) + "..."
                  : item.comments,
                // <StatusButton
                //   statusbar={item.status
                //     .replace(/\s+/g, "")
                //     .toUpperCase()}
                //   key={item.testimonial_id}
                // />,
                <div
                  className="flex justify-center items-center"
                  key={item.testimonial_id}
                >
                  <Switchbutton
                    id={item.testimonial_id}
                    isdeactive={item.is_deactive}
                    toggelclick={() =>
                      handelTooggel(
                        item.testimonial_id,
                        item.is_deactive,
                        "web_portal/testimonials/",
                        "testimonial_id"
                      )
                    }
                  />
                </div>,

                <div
                  className="cursor-pointer relative flex justify-center"
                  key={item.testimonial_id}
                  onClick={() => {
                    setActionDorpDown(item.testimonial_id);
                    setActionOpen(!actionOpen);
                  }}
                >
                  <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                  {actionDropDown === item.testimonial_id && actionOpen && (
                    <ActionDropDown
                      setActionDorpDown={setActionDorpDown}
                      actionDropDown={actionDropDown}
                      setUpdateModal={setUpdateTestimonial}
                      updateModal={updateTestimonial}
                      setId={setTestimonialId}
                      id={item.testimonial_id}
                      item={item}
                      setItem={setTestimonialItem}
                      updateLabel="edit"
                      deleteLabel="delete"
                      setDeleteModel={setDeleteModel}
                      deleteModel={deleteModel}
                      deleteUrl="web_portal/testimonials/"
                      idKey="testimonial_id"
                    />
                  )}
                </div>,
              ].map((cell, cellIndex) => (
                <TableRows
                  key={cellIndex}
                  cell={cell}
                  thIndex={cellIndex}
                  totalHeaders={testimonialHeader.length}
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

export default Testimonial;
{
  /* {tableLoader ? (
  <MainLoader />
) : (
  <>
    {TestimonialData?.data?.results?.length > 0 ? (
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
                {testimonialHeader.map((value, thIndex) => (
                  <TableHeader
                    value={value}
                    key={thIndex}
                    thIndex={thIndex}
                    totalHeaders={testimonialHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {TestimonialData?.data?.results?.map(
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
                      item.testimonial_id,
                      item.name,
                      item.email,
                      item.title,
                      item.comments.length > 60
                        ? item?.comments?.slice(0, 60) + "..."
                        : item.comments,
                      // <StatusButton
                      //   statusbar={item.status
                      //     .replace(/\s+/g, "")
                      //     .toUpperCase()}
                      //   key={item.testimonial_id}
                      // />,
                      <div
                        className="flex justify-center items-center"
                        key={item.testimonial_id}
                      >
                        <Switchbutton
                          id={item.testimonial_id}
                          isdeactive={item.is_deactive}
                          toggelclick={() =>
                            handelTooggel(
                              item.testimonial_id,
                              item.is_deactive,
                              "web_portal/testimonials/",
                              "testimonial_id"
                            )
                          }
                        />
                      </div>,

                      <div
                        className="cursor-pointer relative flex justify-center"
                        key={item.testimonial_id}
                        onClick={() => {
                          setActionDorpDown(item.testimonial_id);
                          setActionOpen(!actionOpen);
                        }}
                      >
           
                        <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                        {actionDropDown === item.testimonial_id &&
                          actionOpen && (
                            <ActionDropDown
                              setActionDorpDown={setActionDorpDown}
                              actionDropDown={actionDropDown}
                              setUpdateModal={setUpdateTestimonial}
                              updateModal={updateTestimonial}
                              setId={setTestimonialId}
                              id={item.testimonial_id}
                              item={item}
                              setItem={setTestimonialItem}
                              updateLabel="edit"
                              deleteLabel="delete"
                              setDeleteModel={setDeleteModel}
                              deleteModel={deleteModel}
                              deleteUrl="web_portal/testimonials/"
                              idKey="testimonial_id"
                            />
                          )}
                      </div>,
                    ].map((cell, cellIndex) => (
                      <TableRows
                        key={cellIndex}
                        cell={cell}
                        thIndex={cellIndex}
                        totalHeaders={testimonialHeader.length}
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
