"use client";
import { handlePartnerAddModel } from "@/apiSection/web/HomeApis";
import { Button } from "@/component/Buttons/Button";
import Model from "@/component/Model";
import { partnerSchema } from "@/component/validation/schema/WebSchema";
import { Globalcontext } from "@/global/GlobalContext";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputText from "@/component/forminputs/FormInputText";
import FormTextarea from "@/component/forminputs/FormTextarea";
import FormInputFile from "@/component/forminputs/FormInputFile";
import EscapeKey from "@/component/Buttons/EscapeKey";
import { useEffect } from "react";

type Inputs = yup.InferType<typeof partnerSchema>;
function PartnerModel({ model, setModel }: any) {
  const { setReload } = Globalcontext();
  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(partnerSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const formData = new FormData();
    formData.append("partner_name", data.partner_name);
    formData.append("description", data.description);
    formData.append("logo", data.logo[0]);

    const response = await handlePartnerAddModel(
      formData,
      "web_portal/partner/"
    );

    if (response?.st === true) {
      toast.success("partner Created Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "partner already exists.");
    } else {
      toast.error(response?.msg || "couldn't create partner.");
    }
  };

  const handleClose = () => {
    setModel(!model);
    reset();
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
    <Model modeltitle="Add partner" model={model} handleClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <FormInputText
            inputLable="Add Partner Name"
            inputname="partner_name"
            inputplaceholder="Enter partner name"
            register={register}
            errors={errors}
            mandatory={true}
          />

          <FormInputFile
            imageLabel="Upload Logo"
            imageName="logo"
            register={register}
            errors={errors}
            multiple={false}
            mandatory={true}
          />
          <FormTextarea
            textAreaLable="description"
            textAreaname="description"
            textAreaplaceholder="Enter your description"
            register={register}
            errors={errors}
            mandatory={true}
          />

          <div className="flex justify-between items-center gap-x-3">
            <Button handleClear={() => reset()} isSubmitting={isSubmitting} />
          </div>
        </div>
      </form>
    </Model>
  );
}

export default PartnerModel;
