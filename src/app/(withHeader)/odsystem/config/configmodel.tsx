import { Button } from "@/component/Buttons/Button";
import Model from "@/component/Model";
import { Globalcontext } from "@/global/GlobalContext";
import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputText from "@/component/forminputs/FormInputText";
import FormTextarea from "@/component/forminputs/FormTextarea";
import EscapeKey from "@/component/Buttons/EscapeKey";
import {
  handleConfigAddModel,
  handleConfigUpdateModel,
} from "@/apiSection/odsystem/configApis";
import { configSchema } from "@/component/validation/schema/OdSchema";
import FormRadio from "@/component/forminputs/FormRadio";

type Inputs = yup.InferType<typeof configSchema>;

function Configmodel({
  model,
  setModel,
  isEdit,
  editData,
  setUpdateConfig,
}: any) {
  const { setReload } = Globalcontext();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(configSchema),
    defaultValues: {
      change_type: "NEW_USER",
    },
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    let response;

    if (isEdit) {
      // update API
      response = await handleConfigUpdateModel(
        data,
        editData.odc_id,
        `control_panel/over-draft/configuration/`
      );
    } else {
      // add API
      response = await handleConfigAddModel(
        data,
        "control_panel/over-draft/configuration/"
      );
    }

    if (response?.st === true) {
      toast.success(isEdit ? "Config Updated" : "Config Created");
      reset();
      setUpdateConfig(false);
      setModel(false);
      setReload(response);
    } else {
      toast.error(response?.msg || "Something went wrong");
    }
  };

  const handleClose = () => {
    reset();
    setUpdateConfig(false);
    setModel(false);
  };

  useEffect(() => {
    if (model) {
      if (isEdit && editData) {
        Object.keys(editData).forEach((key) => {
          setValue(key, editData[key] ?? "");
        });

        if (editData.change_type === null) {
          setValue("change_type", "new_user");
        }
      } else {
        reset({
          change_type: "new_user",
        });
      }
    }
  }, [model, isEdit, editData]);

  return (
    <Model
      modeltitle={isEdit ? "edit config" : "add config"}
      model={model}
      handleClose={handleClose}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <FormInputText
            inputLable="name"
            inputname="name"
            inputplaceholder="enter config name"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <FormInputText
            inputLable="opt in fee"
            inputname="opt_in_fee"
            inputplaceholder="enter opt in fee"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <FormInputText
            inputLable="opt in gst"
            inputname="opt_in_gst"
            inputplaceholder="enter opt in gst"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <FormInputText
            inputLable="free days"
            inputname="free_days"
            inputplaceholder="enter free days"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <FormInputText
            inputLable="max interest days"
            inputname="max_interest_days"
            inputplaceholder="enter max interest days"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <FormInputText
            inputLable="daily interest rate"
            inputname="daily_interest_rate"
            inputplaceholder="enter daily interest rate"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <FormInputText
            inputLable="capitalization policy"
            inputname="capitalization_policy"
            inputplaceholder="enter capitalization policy"
            register={register}
            errors={errors}
            mandatory={true}
          />
          {isEdit && (
            <FormRadio
              inputLabel="Change Type"
              inputName="change_type"
              register={register}
              errors={errors}
              mandatory={true}
              value={watch("change_type")}
              onChange={(e: any) => setValue("change_type", e.target.value)}
              options={[
                { label: "New User", value: "NEW_USER" },
                { label: "All User", value: "ALL_USER" },
              ]}
            />
          )}

          <div className="flex justify-between items-center gap-x-3">
            <Button handleClear={() => reset()} isSubmitting={isSubmitting} />
          </div>
        </div>
      </form>
    </Model>
  );
}

export default Configmodel;
