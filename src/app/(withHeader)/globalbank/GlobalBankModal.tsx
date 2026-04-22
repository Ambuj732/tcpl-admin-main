import React, { useEffect } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Globalcontext } from "@/global/GlobalContext";
import Model from "@/component/Model";
import FormInputText from "@/component/forminputs/FormInputText";
import { Button } from "@/component/Buttons/Button";
import {
  handleGlobalBankModel,
  handleGlobalBankUpdateModel,
} from "@/apiSection/globalBanksApis/GlobalBankApis";
import EscapeKey from "@/component/Buttons/EscapeKey";

// Define schema for validation
const GlobalSchema = yup.object().shape({
  bank_name: yup.string().required("Bank name is required"),
  bank_short_name: yup.string().required("Bank short name is required"),
  ifsc_code: yup.string().notRequired(),
  dmt_fino_id: yup.string().notRequired(),
  dmt_nsdl_id: yup.string().notRequired(),
  dmt_airtel_id: yup.string().notRequired(),
});

// Infer input type from schema
type InputType = yup.InferType<typeof GlobalSchema>;

type GlobalBankModalProps = {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  globalBankUpdateItem: Record<string, string>;
  setGlobalBankUpdateItem: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
};

const GlobalBankModal = ({
  modal,
  setModal,
  globalBankUpdateItem,
  setGlobalBankUpdateItem,
}: GlobalBankModalProps) => {
  const { setReload } = Globalcontext();
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InputType>({
    mode: "all",
    resolver: yupResolver(
      GlobalSchema as unknown as yup.ObjectSchema<InputType>
    ),
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("bank_name", data.bank_name);
    formData.append("bank_short_name", data.bank_short_name);
    formData.append("ifsc_code", data.ifsc_code || "");

    if (globalBankUpdateItem?.gb_id) {
      formData.append("gb_id", globalBankUpdateItem.gb_id);
      formData.append("dmt_fino_id", data.dmt_fino_id || "");
      formData.append("dmt_nsdl_id", data.dmt_nsdl_id || "");
      formData.append("dmt_airtel_id", data.dmt_airtel_id || "");
    }

    const response = globalBankUpdateItem?.gb_id
      ? await handleGlobalBankUpdateModel(formData)
      : await handleGlobalBankModel(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setModal(false);
      setReload(response);
      reset();
      setGlobalBankUpdateItem({}); // Clear update item after submission
    } else {
      toast.error(response?.message || "Something went wrong");
    }
  };

  const handleClose = () => {
    setModal(false);
    reset();
  };

  useEffect(() => {
    if (Number(globalBankUpdateItem?.gb_id) > 0) {
      setValue("bank_name", globalBankUpdateItem?.bank_name || "");
      setValue("bank_short_name", globalBankUpdateItem?.bank_short_name || "");
      setValue("ifsc_code", globalBankUpdateItem?.bank_global_ifsc || "");
      setValue("dmt_fino_id", globalBankUpdateItem?.dmt_fino_id || "");
      setValue("dmt_nsdl_id", globalBankUpdateItem?.dmt_nsdl_id || "");
      setValue("dmt_airtel_id", globalBankUpdateItem?.dmt_airtel_id || "");
    } else {
      reset(); // Reset form when no update item is present
    }
  }, [globalBankUpdateItem]);
  useEffect(() => {
    if (modal) {
      EscapeKey({
        Modal: modal,
        onClose: () => {
          handleClose();
        },
      });
    }
  }, [modal]);
  return (
    <>
      <Model
        model={modal}
        modeltitle={`${
          globalBankUpdateItem?.gb_id ? "Update Global Bank" : "Add Global Bank"
        }`}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="p-4">
          <FormInputText
            inputLable="Bank Name"
            inputname="bank_name"
            register={register}
            errors={errors}
            mandatory
            inputplaceholder="Enter Bank Name"
          />
          <FormInputText
            inputLable="Bank Short Name"
            inputname="bank_short_name"
            register={register}
            errors={errors}
            mandatory
            inputplaceholder="Enter Bank Short Name"
          />
          <FormInputText
            inputLable="IFSC Code"
            inputname="ifsc_code"
            register={register}
            errors={errors}
            mandatory={false}
            inputplaceholder="Enter IFSC Code"
          />

          {globalBankUpdateItem?.gb_id && (
            <>
              <FormInputText
                inputLable="DMT Fino ID"
                inputname="dmt_fino_id"
                register={register}
                errors={errors}
                mandatory={false}
                inputplaceholder="Enter DMT Fino ID"
              />
              <FormInputText
                inputLable="DMT NSDL ID"
                inputname="dmt_nsdl_id"
                register={register}
                errors={errors}
                mandatory={false}
                inputplaceholder="Enter DMT NSDL ID"
              />
              <FormInputText
                inputLable="DMT Airtel ID"
                inputname="dmt_airtel_id"
                register={register}
                errors={errors}
                mandatory={false}
                inputplaceholder="Enter DMT Airtel ID"
              />
            </>
          )}

          <div className="flex justify-center gap-2 mt-4">
            <Button
              handleClear={() => {
                handleClose();
              }}
              clearValue="Cancel"
              isSubmitting={isSubmitting}
            />
          </div>
        </form>
      </Model>
    </>
  );
};

export default GlobalBankModal;
