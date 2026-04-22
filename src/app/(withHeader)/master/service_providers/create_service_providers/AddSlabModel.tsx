import React, { useEffect } from "react";
import toast from "react-hot-toast";
import FormInputHandel from "@/component/forminputs/FormInputHandel";
import FormSelectHandel from "@/component/forminputs/FormSelectHandel";
import Model from "@/component/Model";
import EscapeKey from "@/component/Buttons/EscapeKey";

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
];

function AddSlabModel({
  model,
  setModel,
  setChargeValue,
  ChargeValue,
  chargeTypeValue,
  setChargeTypeValue,
}: {
  model: boolean;
  setModel: any;
  setChargeValue: any;
  ChargeValue: any;
  chargeTypeValue: string;
  setChargeTypeValue: any;
}) {
  const handleClose = () => {
    setModel(!model);
  };

  const handleAdd = () => {
    const lastCharge = ChargeValue[ChargeValue.length - 1];

    if (
      !lastCharge?.rate_type ||
      !lastCharge?.minimum ||
      !lastCharge?.maximum ||
      !lastCharge?.rate
    ) {
      toast.error("Please fill in all the required fields.");
      return;
    }

    setChargeValue((prevCharges: any) =>
      prevCharges.map((charge: any, index: number) =>
        index === prevCharges.length - 1 ? { ...charge, isAdded: true } : charge
      )
    );
    setModel(!model);
  };
  useEffect(() => {
    if (model) {
      EscapeKey({
        Modal: model,
        onClose: () => {
          handleClose();
        },
      });
    }
  }, [model]);
  return (
    <Model
      modeltitle="Slab wise"
      model={model}
      setModel={setModel}
      handleClose={handleClose}
    >
      <form>
        <div className="p-4">
          <FormSelectHandel
            label="Charge Rate Type"
            options={ChargeRateTypeOption}
            placeholder=""
            handleChange={(value: any) => {
              const newRate = ChargeValue?.map((charge: any, index: number) => {
                if (index === ChargeValue.length - 1) {
                  return {
                    ...charge,
                    rate_type: value.value,
                  };
                }
                return charge;
              });

              setChargeValue(newRate);
              setChargeTypeValue(value.value);
            }}
            errors=""
            className=""
            labelClass=""
            mandatory={true}
          />
          <FormInputHandel
            label="Minimum Charge"
            placeholder="Enter your Text here"
            mandatory={true}
            handleChange={(e: any) => {
              if (e.target.value < 0) {
                e.target.value = "";
                return;
              }
              const newRate = ChargeValue?.map((charge: any, index: number) => {
                if (index === ChargeValue.length - 1) {
                  return {
                    ...charge,
                    minimum: e.target.value,
                  };
                }
                return charge;
              });

              setChargeValue(newRate);
            }}
          />
          <FormInputHandel
            label="Maximum Charge"
            placeholder="Enter your Text here"
            mandatory={true}
            handleChange={(e: any) => {
              if (e.target.value < 0) {
                e.target.value = "";
                return;
              }
              if (chargeTypeValue === "is_percent" && e.target.value > 100) {
                e.target.value = "";
                return;
              }

              const newRate = ChargeValue?.map((charge: any, index: number) => {
                if (index === ChargeValue.length - 1) {
                  return {
                    ...charge,
                    maximum: e.target.value,
                  };
                }
                return charge;
              });

              setChargeValue(newRate);
            }}
          />
          <FormInputHandel
            label="Charge Value"
            placeholder="Enter your Text here"
            mandatory={true}
            handleChange={(e: any) => {
              if (e.target.value < 0) {
                e.target.value = "";
                return;
              }
              const newRate = ChargeValue?.map((charge: any, index: number) => {
                if (index === ChargeValue.length - 1) {
                  return {
                    ...charge,
                    rate: e.target.value,
                  };
                }
                return charge;
              });

              setChargeValue(newRate);
            }}
          />
          <div className="flex justify-between items-center gap-x-3">
            <button onClick={handleClose} className="button w-full">
              Cancel
            </button>
            <button type="button" className="button w-full" onClick={handleAdd}>
              Add
            </button>
          </div>
        </div>
      </form>
    </Model>
  );
}

export default AddSlabModel;

// import FormInputHandel from "@/component/forminputs/FormInputHandel";
// import FormSelectHandel from "@/component/forminputs/FormSelectHandel";
// import Model from "@/component/Model";
// import React from "react";

// const ChargeRateTypeOption = [
//   { value: "is_flat", label: "Fixed" },
//   { value: "is_percent", label: "Percentage" },
// ];

// function AddSlabModel({
//   model,
//   setModel,
//   setChargeValue,
//   ChargeValue,
//   chargeTypeValue,
//   setChargeTypeValue,
// }: {
//   model: boolean;
//   setModel: any;
//   setChargeValue: any;
//   ChargeValue: any;
//   chargeTypeValue: string;
//   setChargeTypeValue: any;
// }) {
//   const handleClose = () => {
//     setModel(!model);
//   };

//   return (
//     <Model
//       modeltitle=" Slab wise"
//       model={model}
//       setModel={setModel}
//       handleClose={handleClose}
//     >
//       <form>
//         <div className="p-4">
//           <FormSelectHandel
//             label="Charge Rate Type"
//             options={ChargeRateTypeOption}
//             placeholder=""
//             handleChange={(value: any) => {
//               const newRate = ChargeValue?.map((charge: any, index: number) => {
//                 if (index === ChargeValue.length - 1) {
//                   return {
//                     ...charge,
//                     rate_type: value.value,
//                   };
//                 }
//                 return charge;
//               });

//               setChargeValue(newRate);
//               setChargeTypeValue(value.value);
//             }}
//             errors=""
//             className=""
//             labelClass=""
//             mandatory={true}
//           />
//           <FormInputHandel
//             label="minimum charge"
//             placeholder="Enter your Text here"
//             mandatory={true}
//             handleChange={(e: any) => {
//               if (e.target.value < 0) {
//                 e.target.value = "";
//                 return;
//               }
//               const newRate = ChargeValue?.map((charge: any, index: number) => {
//                 if (index === ChargeValue.length - 1) {
//                   return {
//                     ...charge,
//                     minimum: e.target.value,
//                   };
//                 }
//                 return charge;
//               });

//               setChargeValue(newRate);
//             }}
//           />{" "}
//           <FormInputHandel
//             label="maximum charge"
//             placeholder="Enter your Text here"
//             mandatory={true}
//             handleChange={(e: any) => {
//               if (e.target.value < 0) {
//                 e.target.value = "";
//                 return;
//               }
//               if (chargeTypeValue === "is_percent" && e.target.value > 100) {
//                 e.target.value = "";
//                 return;
//               }

//               const newRate = ChargeValue?.map((charge: any, index: number) => {
//                 if (index === ChargeValue.length - 1) {
//                   return {
//                     ...charge,
//                     maximum: e.target.value,
//                   };
//                 }
//                 return charge;
//               });

//               setChargeValue(newRate);
//             }}
//           />
//           <FormInputHandel
//             label="Charge value"
//             placeholder="Enter your Text here"
//             mandatory={true}
//             handleChange={(e: any) => {
//               if (e.target.value < 0) {
//                 e.target.value = "";
//                 return;
//               }
//               const newRate = ChargeValue?.map((charge: any, index: number) => {
//                 if (index === ChargeValue.length - 1) {
//                   return {
//                     ...charge,
//                     rate: e.target.value,
//                   };
//                 }
//                 return charge;
//               });

//               setChargeValue(newRate);
//             }}
//           />
//           <div className="flex justify-between items-center gap-x-3">
//             <button onClick={handleClose} className="button w-full">
//               cancel
//             </button>
//             <button
//               type="button"
//               className="button w-full"
//               onClick={(e: any) => {
//                 setChargeValue((prevUsers: any) =>
//                   prevUsers.map((user: any) => ({
//                     ...user,
//                     isAdded: true,
//                   }))
//                 );
//                 setModel(!model);
//               }}
//             >
//               add
//             </button>
//           </div>
//         </div>
//       </form>
//     </Model>
//   );
// }

// export default AddSlabModel;
