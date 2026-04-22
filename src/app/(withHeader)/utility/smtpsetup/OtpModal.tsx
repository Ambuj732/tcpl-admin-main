import { LoginButton } from "@/component/Buttons/LoginButton";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import Model from "@/component/Model";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { handleSmtpUpdateModel } from "@/apiSection/utility/smtpApis";
import toast from "react-hot-toast";
import { Globalcontext } from "@/global/GlobalContext";
import EscapeKey from "@/component/Buttons/EscapeKey";

const otpSchema = yup.object({
  otp: yup
    .string()
    .required("please enter otp")
    .matches(/^\d{6}$/, "OTP must be a 6-digit number"),
});

const OtpModal = ({
  model,
  setModel,
  smtpId,
  smtpData,
  setIsEdit,
}: {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  smtpId: number;
  smtpData: any;
  setIsEdit: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { setReload } = Globalcontext();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "all",
    resolver: yupResolver(otpSchema),
  });

  const onSubmit = async (data: any) => {
    const formData = new FormData();
    formData.append("smtp_id", String(smtpId));
    formData.append("encryption_type", String(smtpData.encryption_type));
    formData.append("smtp_host", String(smtpData.smtp_host));
    formData.append("smtp_port", String(smtpData.smtp_port));
    formData.append("smtp_username", String(smtpData.smtp_username));
    formData.append("smtp_password", String(smtpData.smtp_password));
    formData.append("from_email", String(smtpData.from_email));
    formData.append("otp", String(data.otp));

    const response = await handleSmtpUpdateModel(
      formData,
      "admin_hub/admin/email-credentials/"
    );
    if (response?.st === true) {
      toast.success(response?.msg);
      setModel(false);
      setIsEdit(false);
      reset();
      setReload(true);
    } else {
      toast.error(response?.msg || "couldn't upadte smtp.");
    }
  };

  const handleOtpCancel = () => {
    reset();
    setModel(false);
  };

  useEffect(() => {
    if (model) {
      EscapeKey({
        Modal: model,
        onClose: () => {
          handleOtpCancel();
        },
      });
    }
  }, [model]);
  return (
    <Model
      model={model}
      modeltitle="Enter the verification code"
      handleClose={() => handleOtpCancel()}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="p-4">
        <h2 className="text-font6 font-semibold text-[--text-color] uppercase text-center mb-2">
          Enter the verification code
        </h2>
        <p className="text-font14 font-normal text-[--text-color] text-center mb-2">
          Please enter the 6-digit code sent to your email.
        </p>
        <FormInputNumber
          inputLable="Enter One-Time Password(OTP)"
          inputname="otp"
          inputplaceholder="Enter One-Time Password(OTP)"
          register={register}
          errors={errors}
          mandatory={true}
        />
        <div className="w-full flex justify-between items-center gap-x-4 mb-3">
          <button
            type="button"
            className="button w-full"
            onClick={() => handleOtpCancel()}
          >
            Cancel
          </button>
          <LoginButton isSubmitting={isSubmitting} btnName="Submit" />
        </div>
      </form>
    </Model>
  );
};

export default OtpModal;
