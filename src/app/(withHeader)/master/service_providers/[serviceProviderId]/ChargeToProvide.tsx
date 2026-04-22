import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import FormInputHandel from "@/component/forminputs/FormInputHandel";
import FormSelectHandel from "@/component/forminputs/FormSelectHandel";
import { findLabel } from "@/lib/findlabel/findLabel";
import { MdCheck, MdDelete, MdEdit } from "react-icons/md";

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
  { value: "slabwise", label: "Slab wise" },
];

const ChargeToProvide = ({
  chargeValueProvide,
  setChargeValueProvide,
  setRateTypeProvide,
  rateTypeProvide,
  setSlabProvide,
  slabProvide,
  updateServiceProviderData,
  watch,
}: {
  chargeValueProvide: any;
  setChargeValueProvide: any;
  setRateTypeProvide: any;
  rateTypeProvide: string;
  setSlabProvide: any;
  slabProvide: boolean;
  updateServiceProviderData: any;
  watch: any;
}) => {
  const { charges_type } = watch();
  const [editingIndex, setEditingIndex] = useState<number | null>(null); // Track which row is being edited

  // Initialize data from backend
  useEffect(() => {
    if (updateServiceProviderData) {
      const backendData =
        updateServiceProviderData?.data?.results[0]?.charges_data?.filter(
          (item: any) => item?.charge_category === "to_provide"
        );

      if (backendData?.length > 0) {
        const mappedData = backendData.map((item: any) => ({
          rate_type: item.rate_type,
          minimum: item.minimum,
          maximum: item.maximum,
          rate: item.rate,
          isAdded: true, // Default value for isAdded
        }));
        setChargeValueProvide(mappedData);

        // Set the rateType if needed
        if (backendData[0].is_slab) {
          setRateTypeProvide("slabwise");
        } else {
          if (mappedData.length > 0) {
            setRateTypeProvide(mappedData[0].rate_type);
          }
        }

        // setChargeValueProvide((prevUsers: any) =>
        //   prevUsers.map((user: any) => ({
        //     ...user,
        //     rate: backendData?.rate,
        //     rate_type: backendData?.rate_type,
        //   }))
        // );
        // setRateTypeProvide(backendData?.rate_type);
      } else {
        setChargeValueProvide([
          {
            rate_type: rateTypeProvide,
            minimum: 0,
            maximum: 0,
            rate: 0,
            isAdded: false,
          },
        ]);
      }
    }
  }, [updateServiceProviderData]);

  // Handle adding a new slab
  const handleAddSlab = () => {
    if (!rateTypeProvide) {
      toast.error("Please select charge type and rate type");
      return;
    }
    const lastCharge = chargeValueProvide[chargeValueProvide.length - 1];
    if (lastCharge?.isAdded) {
      setChargeValueProvide([
        ...chargeValueProvide,
        {
          rate_type: rateTypeProvide,
          minimum: 0,
          maximum: 0,
          rate: 0,
          isAdded: false,
        },
      ]);
    } else {
      setChargeValueProvide([
        {
          rate_type: rateTypeProvide,
          minimum: 0,
          maximum: 0,
          rate: 0,
          isAdded: false,
        },
      ]);
    }

    setSlabProvide(!slabProvide);
  };

  // Handle rate type change
  const handleRateTypeChange = (value: any) => {
    const newRate = chargeValueProvide.map((charge: any, index: number) =>
      index === chargeValueProvide.length - 1
        ? { ...charge, rate_type: value.value, rate: 0 }
        : charge
    );
    setChargeValueProvide(newRate);
    setRateTypeProvide(value.value);
  };

  // Handle rate change
  const handleRateChange = (e: any) => {
    const { value } = e.target;
    if (rateTypeProvide === "is_percent" && value > 100) {
      toast.error("Percentage should be less than 100");
      return;
    }

    setChargeValueProvide((prevUsers: any) =>
      prevUsers.map((user: any) => ({
        ...user,
        rate: value,
      }))
    );
  };

  // Handle editing a row
  const handleEdit = (index: number) => {
    setEditingIndex(index); // Set the index of the row being edited
  };

  // Handle saving edited data
  const handleSave = (index: number) => {
    setEditingIndex(null); // Exit edit mode
    toast.success("Changes saved successfully");
  };

  // Handle deleting a row
  const handleDelete = (index: number) => {
    const updatedChargeValue = chargeValueProvide.filter(
      (_: any, i: any) => i !== index
    );
    setChargeValueProvide(updatedChargeValue);
    toast.success("Row deleted successfully");
  };

  // Render table rows based on rate type
  const renderTableRows = () => {
    return chargeValueProvide.map((user: any, index: number) => {
      return (
        <tr key={index}>
          <td className="tblbody text-left border capitalize">To provide</td>
          <td className="tblbody text-left border">{charges_type || 0}</td>
          {rateTypeProvide === "slabwise" && (
            <>
              <td className="tblbody text-left border">
                {editingIndex === index ? (
                  <input
                    type="text"
                    value={user.minimum}
                    className="form-control !max-w-[150px]"
                    onChange={(e) =>
                      setChargeValueProvide((prev: any) =>
                        prev.map((item: any, i: number) =>
                          i === index
                            ? { ...item, minimum: e.target.value }
                            : item
                        )
                      )
                    }
                  />
                ) : (
                  user.minimum
                )}
              </td>
              <td className="tblbody text-left border">
                {editingIndex === index ? (
                  <input
                    type="text"
                    value={user.maximum}
                    className="form-control !max-w-[150px]"
                    onChange={(e) =>
                      setChargeValueProvide((prev: any) =>
                        prev.map((item: any, i: number) =>
                          i === index
                            ? { ...item, maximum: e.target.value }
                            : item
                        )
                      )
                    }
                  />
                ) : (
                  user.maximum
                )}
              </td>
            </>
          )}
          <td className="tblbody text-left border">
            {editingIndex === index ? (
              <input
                type="text"
                value={user.rate}
                className="form-control"
                onChange={(e) =>
                  setChargeValueProvide((prev: any) =>
                    prev.map((item: any, i: number) =>
                      i === index ? { ...item, rate: e.target.value } : item
                    )
                  )
                }
              />
            ) : (
              user.rate
            )}
          </td>
          <td className="tblbody text-start border">{user.rate_type} </td>
          <td className="tblbody text-center border">
            <div className="flex justify-center items-center gap-1">
              {editingIndex === index ? (
                <div
                  className="text-[--green]  rounded cursor-pointer border border-[--green]"
                  onClick={() => handleSave(index)}
                >
                  <MdCheck size={18} />
                </div>
              ) : (
                <div
                  className=" text-[--blue-green] rounded cursor-pointer border border-[--blue-green]"
                  onClick={() => handleEdit(index)}
                >
                  <MdEdit size={18} />
                </div>
              )}
              <div
                className="text-[--red]  rounded cursor-pointer border border-[--red]"
                onClick={() => handleDelete(index)}
              >
                <MdDelete size={18} />
              </div>
            </div>
          </td>
        </tr>
      );
    });
  };

  return (
    <>
      <p className="text-[--text-color] text-font16 font-semibold uppercase col-span-full mb-2">
        Charge to Provide
      </p>

      <FormSelectHandel
        label="Charge Rate Type"
        options={ChargeRateTypeOption}
        placeholder=""
        handleChange={handleRateTypeChange}
        value={
          rateTypeProvide
            ? {
                label: findLabel(ChargeRateTypeOption, rateTypeProvide),
                value: rateTypeProvide,
              }
            : null
        }
        errors=""
        className=""
        labelClass=""
        mandatory={true}
      />

      {rateTypeProvide && (
        <>
          {!["is_flat", "is_percent"].includes(rateTypeProvide) ? (
            <div className="w-full mb-4 md:mb-0">
              <div className="w-full text-left">
                <label
                  className="hidden lg:block"
                  style={{ visibility: "hidden" }}
                >
                  hideslabbutton
                </label>
              </div>
              <button
                type="button"
                className="button md:w-full lg:w-auto"
                onClick={handleAddSlab}
              >
                Add Slab
              </button>
            </div>
          ) : (
            <FormInputHandel
              label="Charge Rate"
              placeholder="Enter your rate"
              mandatory={true}
              handleChange={handleRateChange}
              value={chargeValueProvide[chargeValueProvide.length - 1]?.rate}
            />
          )}
        </>
      )}

      <div className="w-full col-span-full overflow-auto horizontal-scroll whitespace-nowrap mb-4">
        <table className="w-full border-collapse border border-[--border]">
          <thead className="bg-[--background] sticky top-0 z-[1]">
            <tr>
              <th className="tblheader text-left border">Charge Category</th>
              <th className="tblheader text-left border">Charges Type</th>
              {rateTypeProvide === "slabwise" && (
                <>
                  <th className="tblheader text-left border">Minimum</th>
                  <th className="tblheader text-left border">Maximum</th>
                </>
              )}
              <th className="tblheader text-left border">
                {rateTypeProvide === "is_flat"
                  ? "Flat Rate"
                  : rateTypeProvide === "is_percent"
                  ? "Percentage Rate"
                  : "rate"}
              </th>
              <th className="tblheader text-left border">rate type</th>
              <th className="tblheader text-left border w-[50px]">Actions</th>
            </tr>
          </thead>
          <tbody>{renderTableRows()}</tbody>
        </table>
      </div>
    </>
  );
};

export default ChargeToProvide;
// import FormInputHandel from "@/component/forminputs/FormInputHandel";
// import FormSelectHandel from "@/component/forminputs/FormSelectHandel";
// import { findLabel } from "@/lib/findlabel/findLabel";
// import React, { useEffect } from "react";
// import toast from "react-hot-toast";

// const ChargeTypeOption = [
//   { value: "CR", label: "Credit (Cr)" },
//   { value: "DR", label: "Debit (Dr)" },
// ];

// const ChargeRateTypeOption = [
//   { value: "is_flat", label: "Fixed" },
//   { value: "is_percent", label: "Percentage" },
//   { value: "slabwise", label: "Slab wise" },
// ];

// const ChargeToProvide = ({
//   chargeValueProvide,
//   setChargeValueProvide,
//   setRateTypeProvide,
//   rateTypeProvide,
//   setSlabProvide,
//   slabProvide,
//   updateServiceProviderData,
//   watch,
// }: {
//   chargeValueProvide: any;
//   setChargeValueProvide: any;
//   setRateTypeProvide: any;
//   rateTypeProvide: string;
//   setSlabProvide: any;
//   slabProvide: boolean;
//   updateServiceProviderData: any;
//   watch: any;
// }) => {
//   const { charges_type } = watch();

//   const handleAddSlab = () => {
//     if (!rateTypeProvide) {
//       toast.error("Please select charge type and rate type");
//       return;
//     }

//     const lastCharge = chargeValueProvide[chargeValueProvide.length - 1];
//     if (lastCharge.isAdded) {
//       setChargeValueProvide([
//         ...chargeValueProvide,
//         {
//           rate_type: rateTypeProvide,
//           minimum: 0,
//           maximum: 0,
//           rate: 0,
//           isAdded: false,
//         },
//       ]);
//     }

//     setSlabProvide(!slabProvide);
//   };

//   const handleRateTypeChange = (value: any) => {
//     const newRate = chargeValueProvide.map((charge: any, index: number) =>
//       index === chargeValueProvide.length - 1
//         ? { ...charge, rate_type: value.value, rate: 0 }
//         : charge
//     );
//     setChargeValueProvide(newRate);
//     setRateTypeProvide(value.value);
//   };

//   const handleRateChange = (e: any) => {
//     const { value } = e.target;
//     if (rateTypeProvide === "is_percent" && value > 100) {
//       toast.error("Percentage should be less than 100");
//       return;
//     }

//     setChargeValueProvide((prevUsers: any) =>
//       prevUsers.map((user: any) => ({
//         ...user,
//         rate: value,
//       }))
//     );
//   };

//   // Initialize data from backend
//   useEffect(() => {
//     if (updateServiceProviderData) {
//       const backendData =
//         updateServiceProviderData?.data?.results[0]?.charges_data?.filter(
//           (item: any) => item?.charge_category === "to_provide"
//         )[0];

//       if (backendData) {
//         setChargeValueProvide((prevUsers: any) =>
//           prevUsers.map((user: any) => ({
//             ...user,
//             rate: backendData?.rate,
//             rate_type: backendData?.rate_type,
//           }))
//         );
//         setRateTypeProvide(backendData?.rate_type);
//       }
//     }
//   }, [updateServiceProviderData]);

//   return (
//     <>
//       <p className="text-[--text-color] text-font16 font-semibold uppercase col-span-full mb-2">
//         charge to provide
//       </p>

//       <FormSelectHandel
//         label="Charge Rate Type"
//         options={ChargeRateTypeOption}
//         placeholder=""
//         handleChange={handleRateTypeChange}
//         value={
//           rateTypeProvide
//             ? {
//                 label: findLabel(ChargeRateTypeOption, rateTypeProvide),
//                 value: rateTypeProvide,
//               }
//             : null
//         }
//         errors=""
//         className=""
//         labelClass=""
//         mandatory={true}
//       />

//       {rateTypeProvide && (
//         <>
//           {!["is_flat", "is_percent"].includes(rateTypeProvide) ? (
//             <div className="w-full mb-4 md:mb-0">
//               <div className="w-full text-left">
//                 <label
//                   className=" hidden lg:block"
//                   style={{ visibility: "hidden" }}
//                 >
//                   hideslabbutton
//                 </label>{" "}
//               </div>
//               <button
//                 type="button"
//                 className="button md:w-full lg:w-auto"
//                 onClick={handleAddSlab}
//               >
//                 Add Slab
//               </button>
//             </div>
//           ) : (
//             <FormInputHandel
//               label="Charge Rate"
//               placeholder="Enter your rate"
//               mandatory={true}
//               handleChange={handleRateChange}
//               value={chargeValueProvide[chargeValueProvide.length - 1].rate}
//             />
//           )}
//         </>
//       )}

//       <div className="w-full col-span-full overflow-auto horizontal-scroll whitespace-nowrap mb-4">
//         <table className="w-full border-collapse border border-[--border]">
//           <thead className="bg-[--background] sticky top-0 z-[1]">
//             <tr>
//               <th className="tblheader text-left border">Charge Category</th>
//               <th className="tblheader text-left border">Charges Type</th>
//               {rateTypeProvide === "slabwise" && (
//                 <>
//                   <th className="tblheader text-left border">Minimum</th>
//                   <th className="tblheader text-left border">Maximum</th>
//                 </>
//               )}
//               <th className="tblheader text-left border">
//                 {rateTypeProvide === "is_flat"
//                   ? "Flat Rate"
//                   : rateTypeProvide === "is_percent"
//                   ? "Percentage Rate"
//                   : "Charges From"}
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {/* Render rows based on rateType */}
//             {rateTypeProvide === "slabwise" &&
//               chargeValueProvide.map((user: any, index: any) => (
//                 <tr key={index}>
//                   <td className="tblbody text-left border capitalize">
//                     To provide
//                   </td>
//                   <td className="tblbody text-left border">
//                     {charges_type || 0}
//                   </td>
//                   <td className="tblbody text-left border">{user.minimum}</td>
//                   <td className="tblbody text-left border">{user.maximum}</td>
//                   <td className="tblbody text-left border">{user.rate}</td>
//                 </tr>
//               ))}

//             {(rateTypeProvide === "is_flat" ||
//               rateTypeProvide === "is_percent") &&
//               updateServiceProviderData?.data?.results[0]?.charges_data
//                 ?.filter((item: any) => item?.charge_category === "to_us")
//                 .map((user: any, index: any) => (
//                   <tr key={index}>
//                     <td className="tblbody text-left border capitalize">
//                       To provide
//                     </td>
//                     <td className="tblbody text-left border">
//                       {charges_type || 0}
//                     </td>
//                     <td className="tblbody text-left border">
//                       {/* {user.rate || 0} */}
//                       {chargeValueProvide[index]?.rate || 0}
//                     </td>
//                   </tr>
//                 ))}
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// };

// export default ChargeToProvide;

{
  /* <div className="w-full col-span-full overflow-auto horizontal-scroll whitespace-nowrap mb-4">
        <>
          <table className="w-full border-collapse border border-[--border]">
            <thead className="bg-[--background] sticky top-0 z-[1]">
              <tr>
                <th className="tblheader text-left border border-[--border] w-[25%]">
                  Charge Category
                </th>
                <th className="tblheader text-left border border-[--border] w-[25%]">
                  Charges Type
                </th>
                <th className="tblheader text-left border border-[--border] w-[25%]">
                  Minimum
                </th>
                <th className="tblheader text-left border border-[--border] w-[25%]">
                  Maximum
                </th>

                <th className="tblheader text-left border border-[--border] w-[25%]">
                  Charges From
                </th>
              </tr>
            </thead>
            <tbody>
              {chargeValueProvide.length > 0 &&
                chargeValueProvide[chargeValueProvide?.length - 1].isAdded && (
                  <>
                    {chargeValueProvide.map((user: any, index: any) => (
                      <tr key={index}>
                        <td className="tblbody text-left border border-[--border]">
                          {user.minimum}
                        </td>
                        <td className="tblbody text-left border border-[--border]">
                          {user.maximum}
                        </td>

                        <td className="tblbody text-left border border-[--border]">
                          {user.rate}
                        </td>
                      </tr>
                    ))}
                  </>
                )}
              {updateServiceProviderData?.data?.results[0]?.charges_data
                ?.filter((item: any) => item?.charge_category === "to_provide")
                .map((user: any, index: any) => (
                  <tr key={index}>
                    <td className="tblbody text-left border border-[--border]">
                      {user.charge_category || 0}
                    </td>
                    <td className="tblbody text-left border border-[--border]">
                      {user.charges_type || 0}
                    </td>
                    <td className="tblbody text-left border border-[--border]">
                      {user.minimum || 0}
                    </td>
                    <td className="tblbody text-left border border-[--border]">
                      {user.maximum || 0}
                    </td>

                    <td className="tblbody text-left border border-[--border]">
                      {user.rate}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </>
      </div> */
}

{
  /* <FormSelectHandel
        label="Charge Type"
        options={ChargeTypeOption}
        placeholder=""
        handleChange={(value: any) => {
          const newRate = chargeValueProvide?.map(
            (charge: any, index: number) => {
              if (index === chargeValueProvide.length - 1) {
                return {
                  ...charge,
                  charges_type: value.value,
                };
              }
              return charge;
            }
          );

          setChargeValueProvide(newRate);

          setChargeTypeValueProvide(value.value);
        }}
        errors=""
        className=""
        labelClass=""
        mandatory={true}
      /> */
}
{
  /* <FormSelectHandel
        label="Charge Rate Type"
        options={ChargeRateTypeOption}
        placeholder=""
        handleChange={(value: any) => {
          const newRate = chargeValueProvide?.map(
            (charge: any, index: number) => {
              if (index === chargeValueProvide.length - 1) {
                return {
                  ...charge,
                  rate_type: value.value,
                };
              }
              return charge;
            }
          );

          setChargeValueProvide(newRate);
          setRateTypeProvide(value.value);
        }}
        errors=""
        className=""
        labelClass=""
        mandatory={true}
      /> */
}

{
  /* {chargeValueProvide[chargeValueProvide?.length - 1].rate_type && (
        <>
          {!["is_flat", "is_percent"].includes(rateTypeProvide) ? (
            <div className="w-full mb-4 md:mb-0">
              <div className="w-full text-left">
                <label
                  className=" hidden lg:block"
                  style={{ visibility: "hidden" }}
                >
                  hideslabbutton
                </label>{" "}
              </div>
              <button
                type="button"
                className="button md:w-full lg:w-auto"
                onClick={() => {
                  if (!rateTypeProvide) {
                    toast.error("please select charge type and rate type");
                    return;
                  }

                  if (
                    chargeValueProvide[chargeValueProvide.length - 1].isAdded
                  ) {
                    setChargeValueProvide([
                      ...chargeValueProvide,
                      {
                        charges_type:
                          chargeValueProvide[chargeValueProvide?.length - 1]
                            .charges_type,
                        rate_type:
                          chargeValueProvide[chargeValueProvide?.length - 1]
                            .rate_type,
                        minimum: 0,
                        maximum: 0,
                        rate: 0,
                        isAdded: false,
                      },
                    ]);
                  }
                  setSlabProvide(!slabProvide);
                }}
              >
                Add Slab
              </button>
            </div>
          ) : (
            <FormInputHandel
              label="Charge rate"
              placeholder="Enter your Text here"
              mandatory={true}
              handleChange={(e: any) => {
                if (rateTypeProvide === "is_percent" && e.target.value > 100) {
                  toast.error("percentage should be less than 100");
                  e.target.value = "";
                  return;
                }

                setChargeValueProvide((prevUsers: any) =>
                  prevUsers.map((user: any) => ({
                    ...user,
                    rate: e.target.value,
                  }))
                );
              }}
            />
          )}
        </>
      )} */
}
