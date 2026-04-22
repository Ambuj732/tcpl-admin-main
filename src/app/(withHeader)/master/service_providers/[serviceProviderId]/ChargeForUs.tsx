import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import FormInputHandel from "@/component/forminputs/FormInputHandel";
import FormSelectHandel from "@/component/forminputs/FormSelectHandel";
import { findLabel } from "@/lib/findlabel/findLabel";
import { MdCheck, MdDelete, MdEdit } from "react-icons/md";

// Constants for charge type and rate type options
const CHARGE_RATE_TYPE_OPTIONS = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
  { value: "slabwise", label: "Slab wise" },
];

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
];

interface ChargeForUsProps {
  rateType: string;
  setChargeValue: (value: any) => void;
  chargeValue: any[];
  setRateType: (value: string) => void;
  slab: boolean;
  setSlab: (value: boolean) => void;
  updateServiceProviderData: any;
  watch: any;
}

const ChargeForUs: React.FC<ChargeForUsProps> = ({
  rateType,
  setChargeValue,
  chargeValue,
  setRateType,
  slab,
  setSlab,
  updateServiceProviderData,
  watch,
}) => {
  const { charges_type } = watch();
  const [editingIndex, setEditingIndex] = useState<number | null>(null); // Track which row is being edited

  // Initialize data from backend
  useEffect(() => {
    if (updateServiceProviderData) {
      const backendData =
        updateServiceProviderData?.data?.results[0]?.charges_data?.filter(
          (item: any) => item?.charge_category === "to_us"
        );

      if (backendData?.length > 0) {
        // Map backend data to the structure expected by chargeValue
        const mappedData = backendData.map((item: any) => ({
          rate_type: item.rate_type,
          minimum: item.minimum,
          maximum: item.maximum,
          rate: item.rate,
          isAdded: true, // Default value for isAdded
        }));

        // Update chargeValue state
        setChargeValue(mappedData);

        // Set the rateType if needed
        if (backendData[0].is_slab) {
          setRateType("slabwise");
        } else {
          if (mappedData.length > 0) {
            setRateType(mappedData[0].rate_type);
          }
        }
      } else {
        setChargeValue([
          {
            rate_type: rateType,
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
    if (!rateType) {
      toast.error("Please select charge type and rate type");
      return;
    }

    const lastCharge = chargeValue[chargeValue.length - 1];
    if (lastCharge && lastCharge?.isAdded) {
      setChargeValue([
        ...chargeValue,
        {
          rate_type: rateType,
          minimum: 0,
          maximum: 0,
          rate: 0,
          isAdded: false,
        },
      ]);
    } else {
      setChargeValue([
        {
          rate_type: rateType,
          minimum: 0,
          maximum: 0,
          rate: 0,
          isAdded: false,
        },
      ]);
    }

    setSlab(!slab);
  };

  // Handle rate type change
  const handleRateTypeChange = (value: any) => {
    const newRate = chargeValue.map((charge, index) =>
      index === chargeValue.length - 1
        ? { ...charge, rate_type: value.value, rate: 0 }
        : charge
    );
    setChargeValue(newRate);
    setRateType(value.value);
  };

  // Handle rate change
  const handleRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (rateType === "is_percent" && Number(value) > 100) {
      toast.error("Percentage should be less than 100");
      return;
    }

    setChargeValue((prevUsers: any) =>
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
    // You can add additional logic here to save the changes if needed
  };

  // Handle deleting a row
  const handleDelete = (index: number) => {
    const updatedChargeValue = chargeValue.filter((_, i) => i !== index);
    setChargeValue(updatedChargeValue);
    toast.success("Row deleted successfully");
  };
  // Render table rows based on rate type
  const renderTableRows = () => {
    return chargeValue.map((user, index) => (
      <tr key={index}>
        <td className="tblbody text-left border">To Us</td>
        <td className="tblbody text-left border">{charges_type || 0}</td>
        {rateType === "slabwise" && (
          <>
            <td className="tblbody text-left border">
              {editingIndex === index ? (
                <input
                  type="text"
                  value={user.minimum}
                  className="form-control !max-w-[150px]"
                  onChange={(e) =>
                    setChargeValue((prev: any) =>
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
                    setChargeValue((prev: any) =>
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
              className="form-control "
              onChange={(e) =>
                setChargeValue((prev: any) =>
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
        <td className="tblbody text-start border">
          {user.rate_type}{" "}
          {/* {editingIndex === index ? (
            <>
              <FormSelectHandel
                label=""
                options={ChargeRateTypeOption}
                placeholder=""
                handleChange={(value: any) => {
                  setChargeValue((prev: any) =>
                    prev.map((item: any, i: number) =>
                      i === index ? { ...item, rate_type: value.value } : item
                    )
                  );
                }}
                value={`${findLabel(ChargeRateTypeOption, user.rate_type)}`}
                errors=""
                className=""
                labelClass=""
                mandatory={true}
              />
            </>
          ) : (
            user.rate_type
          )}{" "} */}
        </td>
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
    ));
  };
  return (
    <>
      <p className="text-[--text-color] text-font16 font-semibold uppercase col-span-full mb-2">
        Charge for Us
      </p>

      <FormSelectHandel
        label="Charge Rate Type"
        options={CHARGE_RATE_TYPE_OPTIONS}
        placeholder=""
        handleChange={handleRateTypeChange}
        value={
          rateType
            ? {
                label: findLabel(CHARGE_RATE_TYPE_OPTIONS, rateType),
                value: rateType,
              }
            : null
        }
        errors=""
        className=""
        labelClass=""
        mandatory={true}
      />

      {rateType && (
        <>
          {!["is_flat", "is_percent"].includes(rateType) ? (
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
              value={chargeValue[chargeValue.length - 1]?.rate}
            />
          )}
        </>
      )}

      {/* <div className="w-full col-span-full overflow-auto horizontal-scroll whitespace-nowrap mb-4"> */}
      <div className="w-full col-span-full overflow-x-auto scrollbar-remove overflow-y-hidden whitespace-nowrap mb-4">
        <table
          className="w-full border-collapse border border-[--border] !table-auto "
          style={{ tableLayout: "fixed" }}
        >
          <thead className="bg-[--background] sticky top-0 z-[1]">
            <tr>
              <th className="tblheader text-left border">Charge Category</th>
              <th className="tblheader text-left border">Charges Type</th>
              {rateType === "slabwise" && (
                <>
                  <th className="tblheader text-left border">Minimum</th>
                  <th className="tblheader text-left border">Maximum</th>
                </>
              )}
              <th className="tblheader text-left border">
                {rateType === "is_flat"
                  ? "Flat Rate"
                  : rateType === "is_percent"
                  ? "Percentage Rate"
                  : "Charges From"}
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

export default ChargeForUs;
