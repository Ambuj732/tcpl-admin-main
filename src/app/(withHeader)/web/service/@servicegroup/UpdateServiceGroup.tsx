"use client";
import { Button } from "@/component/Buttons/Button";
import Model from "@/component/Model";
import { Globalcontext } from "@/global/GlobalContext";
import { useEffect } from "react";
import { useFormState } from "react-dom";
import toast from "react-hot-toast";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputText from "@/component/forminputs/FormInputText";
import FormInputFile from "@/component/forminputs/FormInputFile";
import FormTextarea from "@/component/forminputs/FormTextarea";
import { serviceGroupSchema } from "@/component/validation/schema/WebSchema";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  handleAddServiceGroup,
  handleUpdateServiceGroup,
} from "@/apiSection/web/Services";
import EscapeKey from "@/component/Buttons/EscapeKey";

type Inputs = yup.InferType<typeof serviceGroupSchema>;

function UpdateServiceGroup({
  model,
  setModel,
  serviceGroupItem,
  setServiceGroupItem,
  serviceGroupId,
}: any) {
  const { setReload } = Globalcontext();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(serviceGroupSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const formData = new FormData();
    formData.append("servicegroup_id", serviceGroupId);
    formData.append("group_name", data.group_name);
    formData.append("description", data.description);
    const response = await handleUpdateServiceGroup(
      formData,
      "web_portal/service_group/"
    );

    if (response?.st === true) {
    } else if (response?.st === false) {
      toast.error("service group already exists.");
    }

    if (response?.st === true) {
      toast.success("service group updated Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "service group already exists.");
    } else {
      toast.error(response?.msg || "couldn't update service group.");
    }
  };

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  useEffect(() => {
    setValue("group_name", serviceGroupItem?.group_name);
    setValue("description", serviceGroupItem?.description);
  }, [serviceGroupItem, model]);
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
    <Model modeltitle="Service group" model={model} handleClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <FormInputText
            inputLable="Add Title"
            inputname="group_name"
            inputplaceholder="Enter your title"
            register={register}
            errors={errors}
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

export default UpdateServiceGroup;
