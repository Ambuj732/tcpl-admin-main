import { handleSmtpUpdateModel } from "@/apiSection/utility/smtpApis";
import { Button } from "@/component/Buttons/Button";
import EscapeKey from "@/component/Buttons/EscapeKey";
import FormInputText from "@/component/forminputs/FormInputText";
import Model from "@/component/Model";
import { Globalcontext } from "@/global/GlobalContext";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

const smtpSchema = yup.object({
  smtp_host: yup.string().required("SMTP Host is required"),
  smtp_port: yup.string().required("SMTP Port is required"),
  smtp_username: yup.string().required("SMTP Username is required"),
  smtp_password: yup.string().required("SMTP Password is required"),
  email_use_tls: yup.boolean().required("Use TLS is required"),
  email_use_ssl: yup.boolean().required("Use SSL is required"),
  action_type: yup.string().required("SMTP Action Type is required"),
});

const SmtpModal = ({
  model,
  setModel,
  smtpItem,
  smtpId,
}: {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  smtpItem: any;
  smtpId: number;
}) => {
  const { setReload } = Globalcontext();

  const [emailUseTls, setEmailUseTls] = useState({
    tls: false,
    ssl: false,
  });
  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm({
    mode: "all",
    resolver: yupResolver(smtpSchema),
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("smtp_id", String(smtpId));
    formData.append("email_use_tls", String(emailUseTls.tls));
    formData.append("email_use_ssl", String(emailUseTls.ssl));
    formData.append("action_type", String(data.action_type));
    formData.append("smtp_host", String(data.smtp_host));
    formData.append("smtp_port", String(data.smtp_port));
    formData.append("smtp_username", String(data.smtp_username));
    formData.append("smtp_password", String(data.smtp_password));

    const response = await handleSmtpUpdateModel(
      formData,
      "control_panel/admin/email-credentials/"
    );

    if (response?.st === true) {
      toast.success("SMTP update Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "smtp with this smtp code already exists.");
    } else {
      toast.error(response?.msg || "couldn't upadte smtp.");
    }
  };

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  useEffect(() => {
    setValue("smtp_host", smtpItem?.smtp_host);
    setValue("smtp_port", smtpItem?.smtp_port);
    setValue("smtp_username", smtpItem?.smtp_username);
    setValue("smtp_password", smtpItem?.smtp_password);
    setValue("email_use_tls", smtpItem?.email_use_tls || false);
    setValue("email_use_ssl", smtpItem?.email_use_ssl || false);
    setEmailUseTls({
      tls: smtpItem?.email_use_tls || false,
      ssl: smtpItem?.email_use_ssl || false,
    });
    setValue("action_type", smtpItem?.action_type);
  }, [smtpItem, model]);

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
    <>
      <Model modeltitle="update SMTP" model={model}>
        <form onSubmit={handleSubmit(onSubmit)} className="p-4">
          <FormInputText
            inputLable="SMTP Host"
            inputname="smtp_host"
            inputplaceholder="enter SMTP host"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormInputText
            inputLable="SMTP Port"
            inputname="smtp_port"
            inputplaceholder="enter SMTP port"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormInputText
            inputLable="SMTP Username"
            inputname="smtp_username"
            inputplaceholder="enter SMTP username"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormInputText
            inputLable="SMTP Password"
            inputname="smtp_password"
            inputplaceholder="enter SMTP password"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <div>
            <input
              id="default-checkbox"
              type="checkbox"
              checked={emailUseTls.tls}
              onChange={(e) =>
                setEmailUseTls({ ssl: false, tls: e.target.checked })
              }
              className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
            />
            <label
              htmlFor="default-checkbox"
              className="ml-2 text-font14 font-normal text-[--text-color] text-left capitalize"
            >
              Use TLS
            </label>
          </div>{" "}
          <div>
            <input
              id="default-checkbox"
              type="checkbox"
              checked={emailUseTls.ssl}
              onChange={(e) =>
                setEmailUseTls({ tls: false, ssl: e.target.checked })
              }
              className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
            />
            <label
              htmlFor="default-checkbox"
              className="ml-2 text-font14 font-normal text-[--text-color] text-left capitalize"
            >
              Use SSL
            </label>
          </div>
          <FormInputText
            inputLable="SMTP Action Type"
            inputname="action_type"
            inputplaceholder="enter SMTP action type"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <div className="flex justify-between items-center gap-x-3">
            <Button
              handleClear={handleClose}
              clearValue="cancel"
              isSubmitting={isSubmitting}
            />
          </div>
        </form>
      </Model>
    </>
  );
};

export default SmtpModal;
