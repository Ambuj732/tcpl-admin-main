import { handleGlobalBankModel } from "@/apiSection/globalBanksApis/GlobalBankApis";
import { Button } from "@/component/Buttons/Button";
import EscapeKey from "@/component/Buttons/EscapeKey";
import FormInputFileCoustom from "@/component/forminputs/FormInputFileCoustom";
import Model from "@/component/Model";
import React, { useEffect } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";

import toast from "react-hot-toast";

const InportModal = ({
  modal,
  setModal,
}: {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const handelSubmit: SubmitHandler<FieldValues> = async (data) => {
    if (!data.file[0]) {
      toast.error("Please select a file");
      return;
    }
    const formData = new FormData();
    formData.append("excel_file", data.file[0]);
    const response = await handleGlobalBankModel(formData);
    if (response?.status === "success") {
      toast.success(response.message);
      setModal(false);
    } else {
      toast.error(response?.message || response?.detail);
    }
  };

  const handleClose = () => {
    setModal(false);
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
    <Model model={modal} modeltitle="Import Global Bank">
      <form onSubmit={handleSubmit(handelSubmit)} className="p-4">
        <FormInputFileCoustom
          label="Upload File"
          register={register}
          name="file"
          errors={errors}
          accept=".csv,.xlsx,.xls"
        />
        <div className="flex justify-end gap-2">
          <Button
            submitButtonText="Import"
            handleClear={() => {
              handleClose();
            }}
            clearValue="Cancel"
            isSubmitting={isSubmitting}
          />
        </div>
      </form>
    </Model>
  );
};

export default InportModal;
