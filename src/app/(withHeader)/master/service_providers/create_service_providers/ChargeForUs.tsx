import FormInputHandel from "@/component/forminputs/FormInputHandel";
import FormSelectHandel from "@/component/forminputs/FormSelectHandel";
import React, { useState } from "react";
import toast from "react-hot-toast";

const ChargeTypeOption = [
  { value: "CR", label: "Credit (Cr)" },
  { value: "DR", label: "Debit (Dr)" },
];

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
  { value: "slabwise", label: "Slab wise" },
];

const ChargeForUs = ({
  rateType,
  setChargeValue,
  chargeValue,
  setRateType,
  chargeTypeValue,
  setChargeTypeValue,
  slab,
  setSlab,
}: {
  rateType: string;
  setChargeValue: any;
  chargeValue: any;
  setRateType: any;
  chargeTypeValue: string;
  setChargeTypeValue: any;
  slab: boolean;
  setSlab: any;
}) => {
  // const [slab, setSlab] = useState(false);
  return (
    <>
      <p className="text-[--text-color] text-font16 font-semibold uppercase col-span-full mb-2">
        charge for us
      </p>

      {/* <FormSelectHandel
        label="Charge Type"
        options={ChargeTypeOption}
        placeholder=""
        handleChange={(value: any) => {
          // setChargeValue((prevUsers: any) =>
          //   prevUsers.map((user: any) => ({
          //     ...user,
          //     charges_type: value.value,
          //   }))
          // );
          const newRate = chargeValue?.map((charge: any, index: number) => {
            if (index === chargeValue.length - 1) {
              return {
                ...charge,
                charges_type: value.value,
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
      /> */}

      <FormSelectHandel
        label="Charge Rate Type"
        options={ChargeRateTypeOption}
        placeholder=""
        handleChange={(value: any) => {
          // setChargeValue((prevUsers: any) =>
          //   prevUsers.map((user: any) => ({
          //     ...user,
          //     rate_type: value.value,
          //   }))
          // );
          const newRate = chargeValue?.map((charge: any, index: number) => {
            if (index === chargeValue.length - 1) {
              return {
                ...charge,
                rate_type: value.value,
              };
            }
            return charge;
          });

          setChargeValue(newRate);
          setRateType(value.value);
        }}
        errors=""
        className=""
        labelClass=""
        mandatory={true}
      />

      {chargeValue[chargeValue.length - 1].rate_type && (
        <>
          {!["is_flat", "is_percent"].includes(rateType) ? (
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
                  if (!chargeTypeValue || !rateType) {
                    toast.error("please select charge type and rate type");
                    return;
                  }
                  if (chargeValue[chargeValue.length - 1].isAdded) {
                    setChargeValue([
                      ...chargeValue,
                      {
                        charges_type: chargeTypeValue,
                        rate_type: rateType,
                        minimum: 0,
                        maximum: 0,
                        rate: 0,
                        isAdded: false,
                      },
                    ]);
                  }
                  setSlab(!slab);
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
                if (rateType === "is_percent" && e.target.value > 100) {
                  toast.error("percentage should be less than 100");
                  e.target.value = "";
                  return;
                }
                setChargeValue((prevUsers: any) =>
                  prevUsers.map((user: any) => ({
                    ...user,
                    rate: e.target.value,
                  }))
                );
              }}
            />
          )}
        </>
      )}

      <div className="w-full col-span-full overflow-auto horizontal-scroll whitespace-nowrap mb-4">
        {chargeValue.length > 0 &&
          chargeValue[chargeValue?.length - 1].isAdded &&
          rateType === "slabwise" && (
            <>
              <table className="w-full border-collapse border border-[--border]">
                <thead className="bg-[--background] sticky top-0 z-[1]">
                  <tr>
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
                  {chargeValue.map((user: any, index: any) => (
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
                </tbody>
              </table>
            </>
          )}
      </div>
    </>
  );
};

export default ChargeForUs;
