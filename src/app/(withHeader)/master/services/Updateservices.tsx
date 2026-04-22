import { handleServicesUpdateModel } from "@/apiSection/master/servicesApis";
import { Button } from "@/component/Buttons/Button";
import Model from "@/component/Model";
import { serviceSchema } from "@/component/validation/schema/Master";
import { Globalcontext } from "@/global/GlobalContext";
import React, { useEffect, useRef } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputText from "@/component/forminputs/FormInputText";
import EscapeKey from "@/component/Buttons/EscapeKey";
type Inputs = yup.InferType<typeof serviceSchema>;
function Updateservices({ model, setModel, serviceItem, serviceId }: any) {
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
    resolver: yupResolver(serviceSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const response = await handleServicesUpdateModel(
      data,
      serviceId,
      "control_panel/SaService/"
    );

    if (response?.st === true) {
    } else if (response?.st === false) {
      toast.error("hsnsac with this hsnsac code already exists.");
    }

    if (response?.st === true) {
      toast.success("Service updated Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "service already exists.");
    } else if (response?.st === false) {
      toast.error(response?.msg || "couldn't update service.");
    }
  };

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  useEffect(() => {
    // setValue("service_name", serviceItem?.service_name);
    setValue("description", serviceItem?.description);
  }, [serviceItem, model]);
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
    <Model modeltitle="update Services" model={model} handleClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <div className="w-full mb-4">
            <div className="w-full mb-1 text-left">
              <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                Service name
              </label>
            </div>
            <div className="form-control">{serviceItem?.service_name}</div>
            {/* <input
              type="text"
              placeholder="Service name"
              {...register("service_name")}
              className="form-control"
              value={getValues("service_name")}
              onChange={(e: any) => {
                setValue("service_name", e.target.value);
              }}
            />{" "}
            {errors.service_name && (
              <span className="text-red-600 text-xs">
                {errors.service_name.message}
              </span>
            )} */}
          </div>

          <FormInputText
            inputLable="notes"
            inputname="description"
            inputplaceholder="Enter notes here"
            register={register}
            errors={errors}
            mandatory={true}
          />
          {/* <div className="w-full mb-4">
            <div className="w-full mb-1 text-left">
              <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                Notes
              </label>
            </div>

            <textarea
              placeholder="Enter your Text here"
              className="form-control"
              {...register("description")}
              value={getValues("description")}
              onChange={(e: any) => {
                setValue("description", e.target.value);
              }}
              rows={3}
            />
            {errors.description && (
              <span className="text-red-600 text-xs">
                {errors.description.message}
              </span>
            )}
          </div> */}

          <div className="flex justify-between items-center gap-x-3">
            <Button handleClear={reset} isSubmitting={isSubmitting} />
          </div>
        </div>
      </form>
    </Model>
  );
}

export default Updateservices;
