import { Button } from "@/component/Buttons/Button";
import FrominputDate from "@/component/forminputs/ForminputDate";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputSelectMulti from "@/component/forminputs/FormInputSelectMulti";
import FormInputText from "@/component/forminputs/FormInputText";
import { SingleFilterData } from "@/component/table/SingleFilterData";
import React from "react";
import { useFormContext } from "react-hook-form";

const DepositesShorting = ({
  filter,
  setFilter,
  filtersConfig,
  setFilterData,
}: {
  filter: boolean;
  setFilter: React.Dispatch<React.SetStateAction<boolean>>;
  setFilterData: React.Dispatch<React.SetStateAction<any>>;
  filtersConfig?: {
    type: "select" | "date" | "text" | "multiSelect" | "number";
    name: string;
    label: string;
    options?: { value: string; label: string }[];
    defaultValue?: string;
    isMulti?: boolean;
    setSelectSearchValue?: any;
  }[];
}) => {
  const {
    control,
    watch,
    setValue,
    handleSubmit,
    register,
    formState: { errors },
  } = useFormContext();

  const { date_filter, toDate, fromDate } = watch();
  const onSubmit = (data: any) => {
    const arr = JSON.parse(JSON.stringify(filtersConfig))?.map((item: any) => {
      if (item.type === "multiSelect") {
        return item.name;
      }
    });

    const tempData = JSON.parse(JSON.stringify(data));
    Object.entries(tempData).forEach(([key, value]) => {
      if (arr?.includes(key)) {
        tempData[key] = (value as any)?.map((item: any) => item.value);
      } else {
        tempData[key] = value;
      }
    });

    setFilterData(tempData);
    setFilter(false);
  };

  return (
    <div>
      {filter && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-center items-center w-full  md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700">
            <div className="max-w-[420px] w-full bg-[--bg-white] border-e border-[--border] h-full right-0 top-0 bottom-0 fixed block z-[30]">
              <div className="bg-[--text-color] flex justify-between items-center w-full">
                <h4 className="text-[--bg-white] text-font13 font-normal px-3 py-2 uppercase">
                  Filter
                </h4>
              </div>

              <div className="p-2 overflow-y-auto h-[calc(100%-90px)]">
                {/* MultiSelect */}
                {filtersConfig &&
                  filtersConfig.map((filter) => {
                    if (filter.type === "multiSelect") {
                      return (
                        <FormInputSelectMulti
                          key={filter.name}
                          options={filter.options || []}
                          name={filter.name}
                          value={watch(filter.name)}
                          selectLabel={filter.label}
                          setSelectSearchValue={filter.setSelectSearchValue}
                          control={control}
                          errors={errors}
                          mandatory={false}
                          isMulti
                        />
                      );
                    }
                  })}
                {/* Select */}
                {filtersConfig &&
                  filtersConfig.map((filter) => {
                    if (filter.type === "select") {
                      return (
                        <FormInputSelect
                          key={filter.name}
                          options={filter.options || []}
                          name={filter.name}
                          selectLabel={filter.label}
                          setSelectSearchValue={() => {}}
                          control={control}
                          errors={errors}
                          mandatory={false}
                        />
                      );
                    }
                  })}
                {/* Text */}
                {filtersConfig &&
                  filtersConfig.map((filter) => {
                    if (filter.type === "text") {
                      return (
                        <FormInputText
                          key={filter.name}
                          inputname={filter.name}
                          inputLable={filter.label}
                          register={register}
                          errors={errors}
                          mandatory={false}
                        />
                      );
                    }
                  })}
                {filtersConfig &&
                  filtersConfig.map((filter) => {
                    if (filter.type === "number") {
                      return (
                        <FormInputNumber
                          key={filter.name}
                          inputname={filter.name}
                          inputLable={filter.label}
                          register={register}
                          errors={errors}
                          mandatory={false}
                        />
                      );
                    }
                  })}
                {date_filter === "custom" && (
                  <>
                    {/* Date */}
                    <FrominputDate
                      dateLabel="Start Date"
                      dateName="start_date"
                      dateplaceholder="Start Date"
                      control={control}
                      errors={errors}
                      mandatory={true}
                      maxdate={toDate}
                    />

                    {/* Date */}
                    <FrominputDate
                      dateLabel="End Date"
                      dateName="end_date"
                      dateplaceholder="End Date"
                      mindate={fromDate}
                      control={control}
                      errors={errors}
                      mandatory={true}
                    />
                  </>
                )}

                <div className="flex flex-wrap gap-2">
                  <SingleFilterData
                    setValue={setValue}
                    watch={watch}
                    setFilterData={setFilterData}
                    filtersConfig={filtersConfig as any}
                  />
                </div>
              </div>
              <div className="flex justify-center gap-2 p-2">
                <Button
                  handleClear={() => {
                    filtersConfig?.forEach((filter) => {
                      if (filter.type === "multiSelect") {
                        setValue(filter.name, []);
                      } else {
                        setValue(filter.name, "");
                      }
                    });
                    Object.entries(watch()).forEach(([key, value]) => {
                      if (value && (value as string[]).length > 0) {
                        setFilterData({});
                      }
                    });
                  }}
                  submitValue={
                    Object.values(watch()).some(
                      (value) =>
                        value !== undefined &&
                        value !== null &&
                        value !== "" &&
                        !(Array.isArray(value) && value.length === 0)
                    )
                      ? "submit"
                      : "close"
                  }
                />
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default DepositesShorting;
// !!---------------------------------------------------- do not remove this code ----------------------------------------------------
// Object.entries(data).forEach(([key, value]) => {
//   if (arr?.includes(key)) {
//     data[key] = (value as any)?.map((item: any) => item.value);
//   } else {
//     data[key] = value;
//   }
// });
{
  /* <div className="w-[36px] bg-[--bg-white] h-[35px] flex justify-center items-center">
                  <IoMdClose
                    className="text-font16 text-[--text-color]"
                    onClick={() => setFilter(false)}
                  />
                </div> */
}

// Function to generate schema based on filtersConfig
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
                                  key={item.value}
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
                                          value.filter(
                                            (v) => v.value !== item.value
                                          )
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
