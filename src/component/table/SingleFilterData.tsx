import React from "react";
import { IoMdClose } from "react-icons/io";
import * as yup from "yup";

export const generateSchema = (
  filtersConfig?: {
    type: "select" | "date" | "text" | "multiSelect" | "number";
    name: string;
    label: string;
    options?: { value: string; label: string }[];
    defaultValue?: string;
    isMulti?: boolean;
  }[]
) => {
  const schemaFields: any = {
    days: yup.string().optional(),
    fromDate: yup
      .date()
      .nullable()
      .when("toDate", {
        is: (toDate: Date | null) => toDate != null,
        then: (schema) => schema.required("From Date is required"),
        otherwise: (schema) => schema.nullable(),
      })
      .test(
        "is-before-toDate",
        "From Date must be before To Date",
        function (fromDate) {
          const { toDate } = this.parent;
          if (!fromDate || !toDate) return true;
          return new Date(fromDate) <= new Date(toDate);
        }
      ),
    toDate: yup
      .date()
      .nullable()
      .when("fromDate", {
        is: (fromDate: Date | null) => fromDate != null,
        then: (schema) => schema.required("To Date is required"),
        otherwise: (schema) => schema.nullable(),
      })
      .test(
        "is-after-fromDate",
        "To Date must be after From Date",
        function (toDate) {
          const { fromDate } = this.parent;
          if (!toDate || !fromDate) return true;
          return new Date(toDate) >= new Date(fromDate);
        }
      ),
  };

  const cyclicDeps: any = [
    ["fromDate", "toDate"],
    ["toDate", "fromDate"],
  ];

  // Add fields dynamically based on filtersConfig
  if (filtersConfig && filtersConfig.length > 0) {
    filtersConfig.forEach((filter) => {
      switch (filter.type) {
        case "text":
          schemaFields[filter.name] = yup.string().nullable().optional();
          break;
        case "select":
          schemaFields[filter.name] = yup.string().nullable().optional();
          break;
        case "multiSelect":
          schemaFields[filter.name] = yup.array().nullable().optional();
          break;
        case "date":
          schemaFields[filter.name] = yup.date().nullable().optional();
          break;
        case "number":
          schemaFields[filter.name] = yup.string().nullable().optional();
          break;
        default:
          schemaFields[filter.name] = yup.mixed().nullable().optional();
      }
    });
  }

  return yup.object().shape(schemaFields, cyclicDeps);
};

export const SingleFilterData = ({
  setValue,
  watch,
  setFilterData,
  filtersConfig,
}: {
  setValue: any;
  watch: any;
  setFilterData: any;
  filtersConfig: any;
}) => {
  const watchData = watch();
  return (
    <>
      {Object.entries(watchData)
        .filter(([_, value]) => {
          if (!value) return false;
          if (Array.isArray(value)) return value.length > 0;
          return true;
        })
        .map(([key, value]: any, index: number) => {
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
          return (
            <>
              {displayValueArray.length > 0 ? (
                displayValueArray.map((item, indexM) => {
                  return (
                    <div
                      key={`${key}-${item.value || item.label}`}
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

                          const tempData = JSON.parse(JSON.stringify(watch()));
                          console.log("tempData::: ", tempData);
                          Object.entries(tempData).forEach(([key, value]) => {
                            if (arr?.includes(key)) {
                              tempData[key] = (value as any)?.map(
                                (item: any) => item.value
                              );
                            } else {
                              tempData[key] = value;
                            }
                          });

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

                        const tempData = JSON.parse(JSON.stringify(watchData));
                        Object.entries(tempData).forEach(([key, value]) => {
                          if (arr?.includes(key)) {
                            tempData[key] = (value as any)?.map(
                              (item: any) => item.value
                            );
                          } else {
                            tempData[key] = value;
                          }
                        });

                        setFilterData(tempData);
                      }}
                    />
                  </div>
                </>
              )}
            </>
          );
        })}
    </>
  );
};
