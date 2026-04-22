import { handleHsnUpdateModel } from "@/apiSection/master/hsnApis";
import { Button } from "@/component/Buttons/Button";
import Model from "@/component/Model";
import { hsnSchema } from "@/component/validation/schema/Master";
import { Globalcontext } from "@/global/GlobalContext";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useRef } from "react";

import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputText from "@/component/forminputs/FormInputText";
import FormTextarea from "@/component/forminputs/FormTextarea";
import EscapeKey from "@/component/Buttons/EscapeKey";

type Inputs = yup.InferType<typeof hsnSchema>;

function UpdateHsn({ model, setModel, hsnItem, hsnId }: any) {
  const { setReload } = Globalcontext();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(hsnSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const response = await handleHsnUpdateModel(
      data,
      hsnId,
      "control_panel/hsnsac/"
    );

    if (response?.st === true) {
      toast.success("HSNSAC update Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(
        response?.msg || "hsnsac with this hsnsac code already exists."
      );
    } else {
      toast.error(response?.msg || "couldn't upadte hsnsac.");
    }
  };

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  useEffect(() => {
    setValue("hsnsac_code", hsnItem?.hsnsac_code);
    setValue("tax_rate", hsnItem?.tax_rate);
    setValue("description", hsnItem?.description);
  }, [hsnItem, model]);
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
    <Model modeltitle="update HSN/SAC" model={model} handleClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <FormInputText
            inputLable="HSN/SAC Code"
            inputname="hsnsac_code"
            inputplaceholder="enter HSN/SAC code"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <FormInputText
            inputLable="Tax Rate (%)"
            inputname="tax_rate"
            inputplaceholder="enter Tax Rate (%)"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <FormTextarea
            textAreaLable="Description"
            textAreaname="description"
            textAreaplaceholder="enter Description"
            register={register}
            errors={errors}
            mandatory={true}
          />

          {/* <div className="w-full mb-4">
            <div className="w-full mb-1 text-left">
              <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                HSN/SAC Code
              </label>
            </div>

            <input
              type="text"
              placeholder="HSN/SAC Code"
              {...register("hsnsac_code")}
              value={getValues("hsnsac_code")}
              onChange={(e) => setValue("hsnsac_code", e.target.value)}
              className="form-control"
            />
            {errors.hsnsac_code && (
              <span className="text-red-600 text-xs">
                {errors.hsnsac_code.message}
              </span>
            )}
          </div>
          <div className="w-full mb-4">
            <div className="w-full mb-1 text-left">
              <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                Tax Rate (%)
              </label>
            </div>

            <input
              type="number"
              placeholder="Tax Rate (%)"
              {...register("tax_rate")}
              value={getValues("tax_rate")}
              onChange={(e) => setValue("tax_rate", e.target.value)}
              className="form-control"
            />
            {errors.tax_rate && (
              <span className="text-red-600 text-xs">
                {errors.tax_rate.message}
              </span>
            )}
          </div>
          <div className="w-full mb-4">
            <div className="w-full mb-1 text-left">
              <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                Description
              </label>
            </div>

            <textarea
              placeholder="Enter your Text here"
              {...register("description")}
              value={getValues("description")}
              onChange={(e) => setValue("description", e.target.value)}
              className="form-control"
              rows={3}
            />
            {errors.description && (
              <span className="text-red-600 text-xs">
                {errors.description.message}
              </span>
            )}
          </div> */}

          <div className="flex justify-between items-center gap-x-3">
            <Button handleClear={() => reset()} isSubmitting={isSubmitting} />
          </div>
        </div>
      </form>
    </Model>
  );
}

export default UpdateHsn;
