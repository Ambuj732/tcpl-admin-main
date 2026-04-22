import {
  handleConfigAddModel,
  handleConfigUpdateModel,
} from "@/apiSection/odsystem/configApis";
import { Button } from "@/component/Buttons/Button";
import FormInputText from "@/component/forminputs/FormInputText";
import Model from "@/component/Model";
import {
  limitSchema
} from "@/component/validation/schema/OdSchema";
import { Globalcontext } from "@/global/GlobalContext";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

type Inputs = yup.InferType<typeof limitSchema>;

function OdAccountNewLimitModel({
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
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(limitSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    let response;

    if (isEdit) {
      // update API
      response = await handleConfigUpdateModel(
        data,
        editData.odac_id,
        `control_panel/over-draft/request/`
      );
    } else {
      // add API
      response = await handleConfigAddModel(
        data,
        "control_panel/over-draft/request/"
      );
    }

    if (response?.st === true) {
      toast.success(isEdit ? "Limit Updated" : "Limit Created");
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
      } else {
        reset({
          change_type: "new_user",
        });
      }
    }
  }, [model, isEdit, editData]);

  return (
    <Model
      modeltitle={isEdit ? "update limit" : "add limit"}
      model={model}
      handleClose={handleClose}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <FormInputText
            inputLable="name"
            inputname="user_name"
            inputplaceholder="enter name"
            register={register}
            errors={errors}
            disabled={true}
            mandatory={false}
          />
          <FormInputText
            inputLable="old limit"
            inputname="approved_limit"
            inputplaceholder="enter approved limit"
            register={register}
            errors={errors}
            disabled={true}
            mandatory={false}
          />
          <FormInputText
            inputLable="new limit"
            inputname="new_limit"
            inputplaceholder="enter new limit"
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

export default OdAccountNewLimitModel;
