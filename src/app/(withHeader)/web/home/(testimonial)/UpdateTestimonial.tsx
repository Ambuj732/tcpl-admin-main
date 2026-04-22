import { Button } from "@/component/Buttons/Button";
import Model from "@/component/Model";
import { Globalcontext } from "@/global/GlobalContext";
import React, { useEffect, useRef } from "react";
import { useFormState } from "react-dom";
import toast from "react-hot-toast";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputText from "@/component/forminputs/FormInputText";
import { SubmitHandler, useForm } from "react-hook-form";
import { testimonialSchema } from "@/component/validation/schema/WebSchema";
import FormTextarea from "@/component/forminputs/FormTextarea";
import {
  handleTestimonialsAddModel,
  handleTestimonialsUpdateModel,
} from "@/apiSection/web/HomeApis";
import EscapeKey from "@/component/Buttons/EscapeKey";

type Inputs = yup.InferType<typeof testimonialSchema>;

function UpdateTestimonial({
  model,
  setModel,
  testimonialItem,
  setTestimonialItem,
  testimonialId,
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
    resolver: yupResolver(testimonialSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const formData = new FormData();
    formData.append("testimonial_id ", `${testimonialId}`);
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("title", data.title);
    formData.append("comments", data.comments);
    const response = await handleTestimonialsUpdateModel(
      formData,
      "web_portal/testimonials/"
    );

    if (response?.st === true) {
      toast.success("testimonials Created Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "testimonials already exists.");
    } else {
      toast.error(response?.msg || "couldn't create testimonials.");
    }
  };

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  useEffect(() => {
    setValue("name", testimonialItem?.name);
    setValue("email", testimonialItem?.email);
    setValue("title", testimonialItem?.title);
    setValue("comments", testimonialItem?.comments);
  }, [testimonialItem, model]);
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
    <Model
      modeltitle="update testimonails"
      model={model}
      handleClose={handleClose}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <FormInputText
            inputLable="name"
            inputname="name"
            inputplaceholder="Enter your name"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormInputText
            inputLable="email"
            inputname="email"
            inputplaceholder="Enter your email"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormInputText
            inputLable="title"
            inputname="title"
            inputplaceholder="Enter title "
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormTextarea
            textAreaLable="comments"
            textAreaname="comments"
            textAreaplaceholder="Enter your comments"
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

export default UpdateTestimonial;
