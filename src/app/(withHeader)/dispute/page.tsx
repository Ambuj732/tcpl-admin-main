"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import StatusButton from "@/component/Status";
import {
  generateSchema,
  SingleFilterData,
} from "@/component/table/SingleFilterData";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import TableRows from "@/component/table/TableRows";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { FaGripLines } from "react-icons/fa6";
import DesputeShorting from "./DesputeShorting";
import ReverseTransactionDisputeModel from "./ReverseDisputeModel";

const adminHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "date" },
  { label: "admin name" },
  { label: "customer name" },
  { label: "customer number" },
  // { label: "pud unique id" },
  { label: "sp name" },
  { label: "transaction id" },
  { label: "transaction amount" },
  { label: "transaction status", width: "w-[130px]" },
  { label: "status", width: "w-[130px]" },

  // { label: "check status", width: "w-[50px]" },
  { label: "action", width: "w-[50px]" },
];

const DisputePage = () => {
  const [optionSelect, setOptionSelect] = useState("select...");
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [item, setItem] = useState({});
  const [isReverse, setIsReverse] = useState("");
  const [filterDrawer, setFilterDrawer] = useState(false);
  const [filterData, setFilterData] = useState({});
  console.log("filterData::: ", filterData);
  const [serarchvalue, setSerarchvalue] = useState("");
  const [spIdSearch, setSpIdSearch] = useState("");

  const {
    data: adminData,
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
    url: "control_panel/admin/transaction-dispute/",
    payload: {
      ...filterData,
    },
    refresh: JSON.stringify(filterData),
  });

  const { data: AdminListData }: any = useGetDataSelect({
    url: "control_panel/SaAdmin/",
    payload: {
      page_number: 1,
      page_size: 20,
      search: serarchvalue,
    },
    serarchvalue: serarchvalue,
  });
  const adminOption = AdminListData?.data?.results?.map((item: any) => ({
    value: item.admin_id,
    label: item.name,
  }));

  const { data: SpListData }: any = useGetDataSelect({
    url: "control_panel/ServiceProvider/",
    payload: {
      page_number: 1,
      page_size: 20,
      search: spIdSearch,
    },
    serarchvalue: spIdSearch,
  });
  const spOption = SpListData?.data?.results?.map((item: any) => ({
    value: item.sp_id,
    label: item.provider_name + `(${item.sp_name})`,
  }));

  const filtersConfig = [
    {
      type: "multiSelect",
      name: "admin_id",
      label: "Admin",
      setSelectSearchValue: setSerarchvalue,
      options: adminOption,
    },
    {
      type: "multiSelect",
      name: "sp_id",
      label: "service provider",
      setSelectSearchValue: setSpIdSearch,
      options: spOption,
    },
    {
      type: "multiSelect",
      name: "transaction_status",
      label: "Transaction Status",
      options: [
        { value: "success", label: "Success" },
        { value: "settled", label: "Settled" },
        { value: "pending", label: "Pending" },
        { value: "reversed", label: "Reversed" },
      ],
    },
    {
      type: "select",
      name: "date_filter",
      label: "Date Filter",
      options: [
        { value: "today", label: "Today" },
        { value: "weekly", label: "Weekly" },
        { value: "monthly", label: "Monthly" },
        // { value: "yearly", label: "Yearly" },
        { value: "custom", label: "Custom" },
      ],
    },
    {
      type: "select",
      name: "amount",
      label: "amount range",
      options: [
        { value: "0-100", label: "0 - 100" },
        { value: "101-1000", label: "101 - 1000" },
        { value: "1001-10000", label: "1001 - 10000" },
        // { value: "yearly", label: "Yearly" },
        { value: "10001-100000", label: "10001 - 100000" },
        { value: "above", label: "Above 100000" },
      ],
    },
  ];

  const methods = useForm<any>({
    mode: "all",
    resolver: yupResolver(generateSchema(filtersConfig as any)),
    defaultValues: {},
  });

  const { watch, setValue } = methods;

  return (
    <>
      {updateModal && (
        <ReverseTransactionDisputeModel
          modalToggle={updateModal}
          setModalToggle={setUpdateModal}
          reverseItem={item}
          isReverse={isReverse}
        />
      )}

      {filterData && (
        <FormProvider {...methods}>
          <DesputeShorting
            filter={filterDrawer}
            setFilter={setFilterDrawer}
            setFilterData={setFilterData}
            filtersConfig={filtersConfig as any}
          />
        </FormProvider>
      )}
      <Maincontent>
        <Breadcurm title="Dispute" mainlink="Dispute" />
        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          setOptionSelect={setOptionSelect}
          setTableSearch={setTableSearch}
          setFilterDrawer={setFilterDrawer}
          filterDrawer={filterDrawer}
        >
          <div className="hidden md:flex  w-full overflow-x-auto overflow-y-hidden gap-2 horizontal-scroll">
            <SingleFilterData
              setValue={setValue}
              watch={watch}
              setFilterData={setFilterData}
              filtersConfig={filtersConfig as any}
            />
          </div>
        </Sorting>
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
                  item.td_id,
                  item.created_at,
                  item.admin_name,
                  item.customer_name,
                  item.customer_number,
                  // item.pud_unique_id,
                  item.sp_name,
                  item.transaction_id,
                  item.transaction_amount,
                  <StatusButton
                    statusbar={item.transaction_status}
                    key={item.admin_id}
                  />,
                  <StatusButton
                    statusbar={item.dispute_generate_status}
                    key={item.admin_id}
                  />,

                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.td_id}
                    onClick={
                      item.dispute_generate_status === "PENDING"
                        ? () => {
                            setActionDorpDown(item.td_id);
                            setActionOpen(!actionOpen);
                          }
                        : undefined
                    }
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.td_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                      >
                        <li
                          onClick={() => {
                            setUpdateModal(true);
                            setItem(item);
                            setIsReverse("SETTLED");
                          }}
                          className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
                        >
                          <button type="button" className="capitalize">
                            release
                          </button>
                        </li>
                        <li
                          onClick={() => {
                            setUpdateModal(true);
                            setItem(item);
                            setIsReverse("REJECTED");
                          }}
                          className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
                        >
                          <button type="button" className="capitalize">
                            reject
                          </button>
                        </li>
                      </ActionDropDown>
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
};

export default DisputePage;
