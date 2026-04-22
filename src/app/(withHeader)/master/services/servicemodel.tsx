import { handleServicesAddModel } from "@/apiSection/master/servicesApis";
import { Button } from "@/component/Buttons/Button";
import Model from "@/component/Model";
import { serviceSchema } from "@/component/validation/schema/Master";
import { Globalcontext } from "@/global/GlobalContext";
import React, { useEffect, useRef } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import EscapeKey from "@/component/Buttons/EscapeKey";

type Inputs = yup.InferType<typeof serviceSchema>;

function Servicemodel({ model, setModel }: any) {
  const formRef: any = useRef(null);
  const { setReload } = Globalcontext();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(serviceSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const response = await handleServicesAddModel(
      data,
      "control_panel/SaService/"
    );

    if (response?.st === true) {
      toast.success("Service Created Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "service already exists.");
    } else if (response?.st === false) {
      toast.error(response?.msg || "couldn't create service.");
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
    <Model modeltitle="Add Services" model={model} handleClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <div className="w-full mb-4">
            <div className="w-full mb-1 text-left">
              <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                Service name
              </label>
            </div>

            <input
              type="text"
              placeholder="Service name"
              {...register("service_name")}
              className="form-control"
            />
          </div>

          <div className="w-full mb-4">
            <div className="w-full mb-1 text-left">
              <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                Notes
              </label>
            </div>

            <textarea
              placeholder="Enter your Text here"
              {...register("description")}
              className="form-control"
              rows={3}
            />
          </div>

          <div className="flex justify-between items-center gap-x-3">
            <Button handleClear={() => reset()} isSubmitting={isSubmitting} />
          </div>
        </div>
      </form>
    </Model>
  );
}

export default Servicemodel;
