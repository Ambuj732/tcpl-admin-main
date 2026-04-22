"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import StatusButton from "@/component/Status";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import React, { useState } from "react";
import CategoryModel from "./CategoryModel";
import Switchbutton from "@/component/Switchbutton";
import TableHeader from "@/component/table/TableHeader";
import useGetData from "@/lib/hooks/useGetData";
import TableRows from "@/component/table/TableRows";
import { FaGripLines } from "react-icons/fa6";
import { handelToggel } from "@/component/aipcalls/Submit";
import toast from "react-hot-toast";
import { Globalcontext } from "@/global/GlobalContext";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import useZustand from "@/global/zustand/useZustand";
import MainLoader from "@/component/loaders/MainLoader";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const categoryHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "category name", width: "w-[170px]" },
  { label: "parent category" },
  { label: "description" },
  // { label: "Status", width: "w-[130px]" },
  { label: "on / off", width: "w-[95px]" },
  { label: "action", width: "w-[50px]" },
];

function Productcategory() {
  // const [page_size, setPage_size] = useState(20);
  // const [pageNumber, setPageNumber] = useState(1);
  // const [tableSearch, setTableSearch] = useState("");
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [optionSelect, setOptionSelect] = useState("select...");
  const [categoryModel, setCategoryModel] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);
  const [productId, setProductId] = useState(0);
  const [categoryItem, setCategoryItem] = useState({});
  const {
    data: category,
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
    url: "control_panel/device-category/",
    // payload: {
    //   page_size: page_size,
    //   page_number: pageNumber,
    //   search: search.trim(),
    //   // purchase_id: searchedId,
    // },
    // serarchvalue: search,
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
            item.dc_id === id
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

  const handleTabClick = () => {
    setCategoryModel(!categoryModel);
    setCategoryItem({});
  };
  return (
    <>
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={productId}
        deleteUrl="control_panel/device-category/"
        idKey="dc_id"
      />
      {categoryModel && (
        <CategoryModel
          setModel={setCategoryModel}
          model={categoryModel}
          item={categoryItem}
        />
      )}
      <Maincontent>
        <Breadcurm
          title="Product category"
          mainlink="Stock / "
          thirdlink="Product category"
          addbtn="Add category"
          handleTabClick={handleTabClick}
        />
        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          setOptionSelect={setOptionSelect}
          optionSelect={optionSelect}
          setTableSearch={setSearch}
          tableSearch={search}
        />
        <WithoutTabTableRes>
          <TableWrapper
            loader={tableLoader}
            Header={categoryHeader as headerProps[]}
            dataLength={dataSize}
            action={false}
          >
            {category?.map((item: any, index: number) => (
              <tr key={index} className="!border-b !border-[--border]">
                <th className="tblheader">
                  <input
                    id="default-checkbox"
                    type="checkbox"
                    value=""
                    className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                  />
                </th>
                {[
                  item.dc_id,
                  item.name,
                  item.parent_name,
                  item?.description?.length > 60
                    ? item.description.slice(0, 60) + "..."
                    : item.description,
                  // <StatusButton
                  //   statusbar={item.status
                  //     .replace(/\s+/g, "")
                  //     .toUpperCase()}
                  //   key={item.dc_id}
                  // />,
                  <div
                    className="flex justify-center items-center"
                    key={item.dc_id}
                    onClick={() => !item.is_deactive}
                  >
                    <Switchbutton
                      id={item.dc_id}
                      isdeactive={item.is_deactive}
                      toggelclick={() =>
                        handelTooggel(
                          item.dc_id,
                          item.is_deactive,
                          "control_panel/device-category/",
                          "dc_id"
                        )
                      }
                    />
                  </div>,
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.dc_id}
                    onClick={() => {
                      setActionDorpDown(item.dc_id);
                      setActionOpen(!actionOpen);
                    }}
                  >
                    {/* <MdMoreHoriz className="text-font16 text-center font-bold flex justify-center" /> */}
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.dc_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        setUpdateModal={setCategoryModel}
                        updateModal={categoryModel}
                        setId={setProductId}
                        id={item.dc_id}
                        item={item}
                        setItem={setCategoryItem}
                        updateLabel="edit"
                        deleteLabel="delete"
                        setDeleteModel={setDeleteModel}
                        deleteModel={deleteModel}
                        deleteUrl="control_panel/device-category/"
                        idKey="dc_id"
                      />
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={categoryHeader.length}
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

export default Productcategory;

{
  /* {tableLoader ? (
  <MainLoader />
) : (
  <>
    <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-44px)] w-full">
      <table className="w-full border-collapse border-s-0 border-e-0">
        <thead className="bg-[--background] sticky top-0 z-[1]">
          <tr className="border-b border-[--border]">
            <th className="tblheader w-[60px]">
              <input
                id="default-checkbox"
                type="checkbox"
                value=""
                className="w-[13px] h-[13px] text-[--green] border-[--green-line] focus:ring-[--green-line] accent-[--green-line] rounded-[1px]"
              />
            </th>
            {categoryHeader.map((value, thIndex) => (
              <TableHeader
                value={value}
                key={thIndex}
                thIndex={thIndex}
                action={true}
                totalHeaders={categoryHeader.length}
              />
            ))}
          </tr>
        </thead>
        <tbody>
        </tbody>
      </table>
    </div>
    </>
    )}{" "} */
}
