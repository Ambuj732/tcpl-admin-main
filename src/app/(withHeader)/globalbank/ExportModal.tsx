import { handleGlobalBankModel } from "@/apiSection/globalBanksApis/GlobalBankApis";
import { Button } from "@/component/Buttons/Button";
import EscapeKey from "@/component/Buttons/EscapeKey";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import Model from "@/component/Model";
import React, { useEffect } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";

const ExportModal = ({
  modal,
  setModal,
}: {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const {
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
    reset,
  } = useForm();

  const bankList = [
    { value: "blank", label: "Blank" },
    { value: "existing", label: "Existing" },
  ];

  const handelSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    if (data.bank_id === "blank") {
      formData.append("is_blank", "true");
    } else {
      formData.append("is_export", "true");
    }
    const response = await handleGlobalBankModel(formData);
    if (response?.status === "success") {
      toast.success(response.message);
      setModal(false);
      window.open(response?.data, "_blank");
    } else {
      toast.error(response?.message || response?.detail);
    }
  };

  const handleClose = () => {
    setModal(!modal);
    reset();
  };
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
      <Model model={modal} modeltitle="Export Global Bank">
        <form onSubmit={handleSubmit(handelSubmit)} className="p-4">
          <FormInputSelect
            selectLabel="Select Bank"
            name="bank_id"
            errors={errors}
            options={bankList}
            setSelectSearchValue={() => {}}
            control={control}
            mandatory={true}
          />
          <div className="flex justify-end gap-2">
            <Button
              submitButtonText="Export"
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

export default ExportModal;
