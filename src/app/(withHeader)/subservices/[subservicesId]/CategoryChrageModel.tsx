import { Button } from "@/component/Buttons/Button";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputText from "@/component/forminputs/FormInputText";
import Model from "@/component/Model";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { handleSubSrviceChargeRate } from "@/apiSection/admin/AdminApi";
import { Globalcontext } from "@/global/GlobalContext";
import StaticValueShow from "@/component/StaticValueShow";
import EscapeKey from "@/component/Buttons/EscapeKey";

const ChargeTypeOption = [
  { value: "CR", label: "Credit (Cr)" },
  { value: "DR", label: "Debit (Dr)" },
];

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
];

// Define validation schema using Yup
const schema = yup.object().shape({
  charge_type: yup.string().required("Charge type is required"),
  charge_for_us: yup.object().shape({
    rate_type: yup.string().required("Rate type is required"),
    rate_value: yup
      .number()
      .typeError("Rate value must be a number")
      .required("Rate value is required")
      .positive("Rate value must be positive"),
  }),
  charge_to_provide: yup.object().shape({
    rate_type: yup.string().required("Rate type is required"),
    rate_value: yup
      .number()
      .typeError("Rate value must be a number")
      .required("Rate value is required")
      .positive("Rate value must be positive"),
  }),
});

const CategoryChrageModel = ({
  model,
  setModel,
  categoryId,
  hsnItem,
  isTableConfiged,
}: {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  categoryId: number;
  hsnItem: any;
  isTableConfiged: boolean;
}) => {
  const { setReload } = Globalcontext();
  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<any>({
    mode: "all",
    resolver: yupResolver(schema), // Integrate Yup validation
  });

  console.log("hsnItem::: ", hsnItem);
  // onSubmit function
  const onSubmit = async (data: any) => {
    // Convert the data to FormData
    const formData = new FormData();
    // Append top-level fields
    if (isTableConfiged) {
      formData.append("payment_method", hsnItem?.payment_method);
      formData.append("card_type", hsnItem?.card_type);
      formData.append("card_sub_type", hsnItem?.card_sub_type);
      formData.append("card_network", hsnItem?.card_network);
    }
    formData.append("ss_id", `${categoryId}`);
    formData.append("sp_id", `${localStorage.getItem("service_id")}`);
    formData.append("charge_type", data.charge_type);
    formData.append("to_us_charges", JSON.stringify(data.charge_for_us));
    formData.append(
      "to_provide_charges",
      JSON.stringify(data.charge_to_provide)
    );

    const response = await handleSubSrviceChargeRate(
      formData,
      "control_panel/admin/service/sub-service/"
    );
    if (response?.st === true) {
      setReload(response);
      toast.success(response?.msg || "Category charge updated successfully.");
      setModel(false);
      reset();
    } else {
      toast.error(response?.msg || "Category charge already exists.");
    }
  };

  const handleCancel = () => {
    setModel(false);
    reset();
  };
  useEffect(() => {
    if (hsnItem) {
      reset({
        charge_type: hsnItem.to_us_charges?.charge_type || "",
        charge_for_us: {
          rate_type: hsnItem.to_us_charges?.rate_type || "",
          rate_value: hsnItem.to_us_charges?.rate_value || "",
        },
        charge_to_provide: {
          rate_type: hsnItem.to_provide_charges?.rate_type || "",
          rate_value: hsnItem.to_provide_charges?.rate_value || "",
        },
      });
    }
  }, [hsnItem, reset]);
  useEffect(() => {
    if (model) {
      EscapeKey({
        Modal: model,
        onClose: () => {
          handleCancel();
        },
      });
    }
  }, [model]);
  return (
    <>
      <Model
        modeltitle="Category Charge"
        model={model}
        className="max-w-[500px]"
      >
        <div className="p-4">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Category Name */}
            {isTableConfiged ? (
              <>
                {hsnItem?.payment_method && (
                  <StaticValueShow
                    label="payment method"
                    value={hsnItem?.payment_method}
                  />
                )}{" "}
                {hsnItem?.card_type && (
                  <StaticValueShow
                    label="card type"
                    value={hsnItem?.card_type}
                  />
                )}{" "}
                {hsnItem?.card_sub_type && (
                  <StaticValueShow
                    label="card type"
                    value={hsnItem?.card_sub_type}
                  />
                )}{" "}
                {hsnItem?.card_network && (
                  <StaticValueShow
                    label="card network"
                    value={hsnItem?.card_network}
                  />
                )}
              </>
            ) : (
              <StaticValueShow
                label="category name "
                value={hsnItem?.ss_name}
              />
            )}

            {/* Charge Type */}

            <FormInputSelect
              options={ChargeTypeOption}
              selectLabel="charge type"
              setSelectSearchValue={""}
              setValue={setValue}
              name="charge_type" // Top-level field
              control={control}
              errors={errors}
              mandatory={true}
            />

            {/* Charge for Us */}
            <p className="uppercase text-font15 font-semibold mb-1">
              charge for us
            </p>
            <div className="grid grid-cols-2 gap-x-4">
              <FormInputSelect
                options={ChargeRateTypeOption}
                selectLabel="rate type"
                setSelectSearchValue={""}
                setValue={setValue}
                name="charge_for_us.rate_type" // Nested under "charge_for_us"
                control={control}
                errors={errors}
                mandatory={true}
              />

              <FormInputText
                inputLable="rate value"
                inputname="charge_for_us.rate_value" // Nested under "charge_for_us"
                inputplaceholder=""
                register={register}
                errors={errors}
                mandatory={true}
              />
            </div>

            {/* Charge to Provide */}
            <p className="uppercase text-font15 font-semibold mb-1">
              charge to provide
            </p>
            <div className="grid grid-cols-2 gap-x-4">
              <FormInputSelect
                options={ChargeRateTypeOption}
                selectLabel="rate type"
                setSelectSearchValue={""}
                setValue={setValue}
                name="charge_to_provide.rate_type" // Nested under "charge_to_provide"
                control={control}
                errors={errors}
                mandatory={true}
              />

              <FormInputText
                inputLable="rate value"
                inputname="charge_to_provide.rate_value" // Nested under "charge_to_provide"
                inputplaceholder=""
                register={register}
                errors={errors}
                mandatory={true}
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end items-center gap-x-3 mt-4">
              <Button
                clearValue="Cancel"
                isSubmitting={isSubmitting} // Disable button while submitting
                handleClear={handleCancel}
              />
            </div>
          </form>
        </div>
      </Model>
    </>
  );
};

export default CategoryChrageModel;
