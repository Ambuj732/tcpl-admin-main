"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import MainLoader from "@/component/loaders/MainLoader";
import NoData from "@/component/nodata/NoData";
import Sorting from "@/component/sorting/shorting";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import { Globalcontext } from "@/global/GlobalContext";
import React, { useState } from "react";
import DocumentModel from "./DocumentModel";
import useGetData from "@/lib/hooks/useGetData";
import Pagination from "@/component/Pagination";
import TableRows from "@/component/table/TableRows";
import TableHeader from "@/component/table/TableHeader";
import { FaGripLines } from "react-icons/fa6";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import StatusButton from "@/component/Status";
import Switchbutton from "@/component/Switchbutton";
import toast from "react-hot-toast";
import { handelToggel } from "@/component/aipcalls/Submit";
import { handelDocToggel } from "@/apiSection/master/DocList";
import UpdateDocumentModel from "./UpdateDocListModel";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

const DocumentHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "label Name" },
  { label: "document name" },
  { label: "document slug name" },
  { label: "on / off", width: "w-[95px]" },
  { label: "action", width: "w-[50px]" },
];

const DocumentGroup = () => {
  const [optionSelect, setOptionSelect] = useState("select...");
  // const [page_size, setPage_size] = useState(20);
  // const { loading, setReload } = Globalcontext();
  // const [tableSearch, setTableSearch] = useState("");
  // const [pageNumber, setPageNumber] = useState(1);
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [documentModel, setDocumentModel] = useState(false);
  const [documentId, setDocumentId] = useState(0);
  const [documentItem, setDocumentItem] = useState({});
  const [updateDocument, setUpdateDocument] = useState(false);
  const [actionOpen, setActionOpen] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);

  const {
    data: docList,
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
    url: "control_panel/RequiredDocumentList/",
    // payload: {
    //   page_size: page_size,
    //   page_number: pageNumber,
    //   search: tableSearch.trim(),
    //   // purchase_id: searchedId,
    // },
    // refresh: pageNumber,
    // serarchvalue: tableSearch,
  });

  const handelTooggel = async (
    id: any,
    isdeactive: any,
    url: any,
    key: any
  ) => {
    const toggelValue = await handelDocToggel({
      id: id,
      isdeactive: !isdeactive,
      url: url,
      key: key,
    });
    if (toggelValue) {
      if (toggelValue?.st === true) {
        toast.success(toggelValue?.msg);
        setData((prevData: any) => {
          const updatedResults = prevData?.map((item: any) =>
            item.rdl_id === id
              ? { ...item, is_required: !item.is_required }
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
    setDocumentModel(!documentModel);
  };

  return (
    <>
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={documentId}
        deleteUrl="control_panel/RequiredDocumentList/"
        idKey="rdl_id"
      />
      <DocumentModel model={documentModel} setModel={setDocumentModel} />
      <UpdateDocumentModel
        model={updateDocument}
        setModel={setUpdateDocument}
        docItem={documentItem}
        docId={documentId}
      />
      <Maincontent>
        <Breadcurm
          title="Document list"
          mainlink="Masters /"
          thirdlink="Document list"
          addbtn="Add Document list"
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
            Header={DocumentHeader as headerProps[]}
            dataLength={dataSize}
          >
            {" "}
            {docList?.map((item: any, index: number) => (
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
                  item.rdl_id,
                  item.label_name,
                  item.document_name,
                  item.document_slug,
                  // <StatusButton
                  //   statusbar={item.status
                  //     .replace(/\s+/g, "")
                  //     .toUpperCase()}
                  //   key={item.rdl_id}
                  // />,
                  <div
                    className="flex justify-center items-center"
                    key={item.rdl_id}
                    onClick={() => !item.is_required}
                  >
                    <Switchbutton
                      id={item.rdl_id}
                      isdeactive={!item.is_required}
                      toggelclick={() =>
                        handelTooggel(
                          item.rdl_id,
                          item.is_required,
                          "control_panel/RequiredDocumentList/",
                          "rdl_id"
                        )
                      }
                    />
                  </div>,
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.rdl_id}
                    onClick={() => {
                      setActionDorpDown(item.rdl_id);
                      setActionOpen(!actionOpen);
                    }}
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.rdl_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        setUpdateModal={setUpdateDocument}
                        updateModal={updateDocument}
                        setId={setDocumentId}
                        id={item.rdl_id}
                        item={item}
                        setItem={setDocumentItem}
                        updateLabel="edit"
                        deleteLabel="delete"
                        setDeleteModel={setDeleteModel}
                        deleteModel={deleteModel}
                        deleteUrl="control_panel/RequiredDocumentList/"
                        idKey="rdl_id"
                      />
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={DocumentHeader.length}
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
};

export default DocumentGroup;

{
  /* {tableLoader ? (
  <MainLoader />
) : (
  <>
    {docList?.data?.results?.length > 0 ? (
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
                {DocumentHeader.map((value, thIndex) => (
                  <TableHeader
                    value={value}
                    key={thIndex}
                    thIndex={thIndex}
                    totalHeaders={DocumentHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {docList?.data?.results?.map(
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
                      item.rdl_id,
                      item.label_name,
                      item.document_name,
                      item.document_slug,
                      // <StatusButton
                      //   statusbar={item.status
                      //     .replace(/\s+/g, "")
                      //     .toUpperCase()}
                      //   key={item.rdl_id}
                      // />,
                      <div
                        className="flex justify-center items-center"
                        key={item.rdl_id}
                        onClick={() => !item.is_required}
                      >
                        <Switchbutton
                          id={item.rdl_id}
                          isdeactive={!item.is_required}
                          toggelclick={() =>
                            handelTooggel(
                              item.rdl_id,
                              item.is_required,
                              "control_panel/RequiredDocumentList/",
                              "rdl_id"
                            )
                          }
                        />
                      </div>,
                      <div
                        className="cursor-pointer relative flex justify-center"
                        key={item.rdl_id}
                        onClick={() => {
                          setActionDorpDown(item.rdl_id);
                          setActionOpen(!actionOpen);
                        }}
                      >
                        <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                        {actionDropDown === item.rdl_id &&
                          actionOpen && (
                            <ActionDropDown
                              setActionDorpDown={setActionDorpDown}
                              actionDropDown={actionDropDown}
                              setUpdateModal={setUpdateDocument}
                              updateModal={updateDocument}
                              setId={setDocumentId}
                              id={item.rdl_id}
                              item={item}
                              setItem={setDocumentItem}
                              updateLabel="edit"
                              deleteLabel="delete"
                              setDeleteModel={setDeleteModel}
                              deleteModel={deleteModel}
                              deleteUrl="control_panel/RequiredDocumentList/"
                              idKey="rdl_id"
                            />
                          )}
                      </div>,
                    ].map((cell, cellIndex) => (
                      <TableRows
                        key={cellIndex}
                        cell={cell}
                        thIndex={cellIndex}
                        totalHeaders={DocumentHeader.length}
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
