"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import {
  generateSchema,
  SingleFilterData,
} from "@/component/table/SingleFilterData";
import { headerProps } from "@/component/table/TableBodyWrapper";
import TableBodyWrapperAdmin from "@/component/table/TableBodyWrapperAdmin";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import ApproveRejectModal from "./ApproveRejectModal";
import DepositesShorting from "./DepositesShorting";
import FundRequestTable from "./FundRequestTable";

const FundRequestHeader = [
  { label: "id" },
  { label: "date" },
  { label: "Admin Name" },
  { label: "Bank Name" },
  { label: "Payment mode" },
  { label: "Amount" },
  { label: "Transaction ID / UTR" },
  { label: "Transaction Receipt" },
  { label: "remark" },
  { label: "Status", width: "w-[130px]" },
  { label: "Action", width: "w-[50px]" },
];

const DocumentManagementPage = () => {
  const [optionSelect, setOptionSelect] = useState("select...");
  const [ApproveRejectMethod, setApproveRejectMethod] = useState("");
  const [ApproveRejectToggle, setApproveRejectToggle] = useState(false);
  const [filterDrawer, setFilterDrawer] = useState(false);
  const [filterData, setFilterData] = useState({});
  const [serarchvalue, setSerarchvalue] = useState("");
  const [ApproveRejectPayload, setApproveRejectPayload]: any = useState({
    fr_id: 0,
    request_status: "",
    reason: "",
  });

  const {
    data: BankListData,
    tableLoader,
    dataSize,
    page_size,
    setPage_size,
    setTableSearch,
    totalItems,
    pageNumber,
    setPageNumber,
    totalPages,
    tableSearch,
  }: any = useGetDataWithPage({
    url: "control_panel/admin/fund-request/",
    payload: {
      ...filterData,
    },
    refresh: JSON.stringify(filterData),
  });

  const handleDeleteClick = (id: any) => {
    setApproveRejectMethod("Reject");
    setApproveRejectPayload({
      ...ApproveRejectPayload,
      fr_id: id,
      request_status: "REJECT",
    });
    setApproveRejectToggle(true);
  };
  const handelUpdateClick = (item: Record<string, any>) => () => {
    setApproveRejectMethod("Approve");
    setApproveRejectPayload({
      ...ApproveRejectPayload,
      fr_id: item,
      request_status: "ACCEPT",
    });
    setApproveRejectToggle(true);
  };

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
      <ApproveRejectModal
        model={ApproveRejectToggle}
        setModel={setApproveRejectToggle}
        ApproveRejectPayload={ApproveRejectPayload}
        setApproveRejectPayload={setApproveRejectPayload}
        ApproveRejectMethod={ApproveRejectMethod}
        setApproveRejectMethod={setApproveRejectMethod}
      />

      {filterData && (
        <FormProvider {...methods}>
          <DepositesShorting
            filter={filterDrawer}
            setFilter={setFilterDrawer}
            setFilterData={setFilterData}
            filtersConfig={filtersConfig as any}
          />
        </FormProvider>
      )}

      <Maincontent>
        <Breadcurm
          title="deposite Management"
          mainlink="deposites / "
          thirdlink="deposite Management"
        />

        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          setOptionSelect={setOptionSelect}
          tableSearch={tableSearch}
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
          <TableBodyWrapperAdmin
            loader={tableLoader}
            dataLength={dataSize}
            hsnHeader={FundRequestHeader as headerProps[]}
            dataSize={dataSize}
          >
            <FundRequestTable
              allData={BankListData}
              handelUpdateClick={handelUpdateClick}
              handleDeleteClick={handleDeleteClick}
              setApproveRejectMethod={setApproveRejectMethod}
              setApproveRejectPayload={setApproveRejectPayload}
              ApproveRejectPayload={ApproveRejectPayload}
              setApproveRejectToggle={setApproveRejectToggle}
            />
          </TableBodyWrapperAdmin>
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

export default DocumentManagementPage;

// !!---------------------------------------------------- do not remove this code ----------------------------------------------------

// const generateSchema = (
//   filtersConfig?: {
//     type: "select" | "date" | "text" | "multiSelect" | "number";
//     name: string;
//     label: string;
//     options?: { value: string; label: string }[];
//     defaultValue?: string;
//     isMulti?: boolean;
//   }[]
// ) => {
//   const schemaFields: any = {
//     days: yup.string().optional(),
//     fromDate: yup
//       .date()
//       .nullable()
//       .when("toDate", {
//         is: (toDate: Date | null) => toDate != null,
//         then: (schema) => schema.required("From Date is required"),
//         otherwise: (schema) => schema.nullable(),
//       })
//       .test(
//         "is-before-toDate",
//         "From Date must be before To Date",
//         function (fromDate) {
//           const { toDate } = this.parent;
//           if (!fromDate || !toDate) return true;
//           return new Date(fromDate) <= new Date(toDate);
//         }
//       ),
//     toDate: yup
//       .date()
//       .nullable()
//       .when("fromDate", {
//         is: (fromDate: Date | null) => fromDate != null,
//         then: (schema) => schema.required("To Date is required"),
//         otherwise: (schema) => schema.nullable(),
//       })
//       .test(
//         "is-after-fromDate",
//         "To Date must be after From Date",
//         function (toDate) {
//           const { fromDate } = this.parent;
//           if (!toDate || !fromDate) return true;
//           return new Date(toDate) >= new Date(fromDate);
//         }
//       ),
//   };

//   const cyclicDeps: any = [
//     ["fromDate", "toDate"],
//     ["toDate", "fromDate"],
//   ];

//   // Add fields dynamically based on filtersConfig
//   if (filtersConfig && filtersConfig.length > 0) {
//     filtersConfig.forEach((filter) => {
//       switch (filter.type) {
//         case "text":
//           schemaFields[filter.name] = yup.string().nullable().optional();
//           break;
//         case "select":
//           schemaFields[filter.name] = yup.string().nullable().optional();
//           break;
//         case "multiSelect":
//           schemaFields[filter.name] = yup.array().nullable().optional();
//           break;
//         case "date":
//           schemaFields[filter.name] = yup.date().nullable().optional();
//           break;
//         case "number":
//           schemaFields[filter.name] = yup.string().nullable().optional();
//           break;
//         default:
//           schemaFields[filter.name] = yup.mixed().nullable().optional();
//       }
//     });
//   }

//   return yup.object().shape(schemaFields, cyclicDeps);
// };

{
  /* {Object.entries(watch())
              .filter(([_, value]) => {
                if (!value) return false;
                if (Array.isArray(value)) return value.length > 0;
                return true;
              })
              .map(([key, value]: any) => {
                let displayValue = "";
                let displayValueArray = [];

                if (Array.isArray(value)) {
                  // Handle multi-select: [{ label, value }, ...]
                  if (
                    value.length > 0 &&
                    typeof value[0] === "object" &&
                    value[0]?.label
                  ) {
                    displayValueArray = value.map((v) => v);
                  } else {
                    displayValueArray = value;
                  }
                } else if (typeof value === "object") {
                  // Handle single-select object: { label, value }
                  displayValue = value.label || String(value.value || "");
                } else {
                  // Handle normal string/number
                  displayValue = String(value);
                }
                console.log("displayValueArray::: ", displayValueArray);
                return (
                  <>
                    {displayValueArray.length > 0 ? (
                      displayValueArray.map((item) => {
                        return (
                          <div
                            key={key}
                            className="inline-flex items-center gap-2 bg-[--bg-white] px-3 py-1 rounded border border-[--border] whitespace-nowrap flex-shrink-0"
                          >
                            <span className="text-font12 font-medium text-[--text-color] capitalize">
                              {item.label}
                            </span>

                            <IoMdClose
                              className="text-font16 text-[--red] cursor-pointer"
                              onClick={() => {
                                if (Array.isArray(value)) {
                                  setValue(
                                    key,
                                    value.filter((v) => v.value !== item.value)
                                  );
                                } else {
                                  if (key === "date_filter") {
                                    setValue(key, "");
                                    setValue("start_date", "");
                                    setValue("end_date", "");
                                  } else {
                                    setValue(key, "");
                                  }
                                }
                                const arr = JSON.parse(
                                  JSON.stringify(filtersConfig)
                                )?.map((item: any) => {
                                  if (item.type === "multiSelect") {
                                    return item.name;
                                  }
                                });

                                const tempData = JSON.parse(
                                  JSON.stringify(watch())
                                );
                                Object.entries(tempData).forEach(
                                  ([key, value]) => {
                                    if (arr?.includes(key)) {
                                      tempData[key] = (value as any)?.map(
                                        (item: any) => item.value
                                      );
                                    } else {
                                      tempData[key] = value;
                                    }
                                  }
                                );

                                setFilterData(tempData);
                              }}
                            />
                          </div>
                        );
                      })
                    ) : (
                      <>
                        <div
                          key={key}
                          className="inline-flex items-center gap-2 bg-[--bg-white] px-3 py-1 rounded border border-[--border] whitespace-nowrap flex-shrink-0"
                        >
                          <span className="text-font12 font-medium text-[--text-color] capitalize">
                            {displayValue}
                          </span>

                          <IoMdClose
                            className="text-font16 text-[--red] cursor-pointer"
                            onClick={() => {
                              if (Array.isArray(value)) {
                                setValue(key, []);
                              } else {
                                if (key === "date_filter") {
                                  setValue(key, "");
                                  setValue("start_date", "");
                                  setValue("end_date", "");
                                } else {
                                  setValue(key, "");
                                }
                              }
                              const arr = JSON.parse(
                                JSON.stringify(filtersConfig)
                              )?.map((item: any) => {
                                if (item.type === "multiSelect") {
                                  return item.name;
                                }
                              });

                              const tempData = JSON.parse(
                                JSON.stringify(watch())
                              );
                              Object.entries(tempData).forEach(
                                ([key, value]) => {
                                  if (arr?.includes(key)) {
                                    tempData[key] = (value as any)?.map(
                                      (item: any) => item.value
                                    );
                                  } else {
                                    tempData[key] = value;
                                  }
                                }
                              );

                              setFilterData(tempData);
                            }}
                          />
                        </div>
                      </>
                    )}
                  </>
                );
              })} */
}
// !!---------------------------------------------------- do not remove this code ----------------------------------------------------
