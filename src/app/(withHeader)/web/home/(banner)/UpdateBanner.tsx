"use client";
import { handleBannerUpdateModel } from "@/apiSection/web/HomeApis";
import { Button } from "@/component/Buttons/Button";
import Model from "@/component/Model";
import { bannerSchema } from "@/component/validation/schema/WebSchema";
import { Globalcontext } from "@/global/GlobalContext";
import { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputText from "@/component/forminputs/FormInputText";
import FormInputFile from "@/component/forminputs/FormInputFile";
import FormTextarea from "@/component/forminputs/FormTextarea";
import EscapeKey from "@/component/Buttons/EscapeKey";

type Inputs = yup.InferType<typeof bannerSchema>;

function UpdaetBanner({
  model,
  setModel,
  bannerItem,
  setBannerItem,
  bannerId,
}: any) {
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
    resolver: yupResolver(bannerSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const formData = new FormData();
    formData.append("banner_id", bannerId);
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("image_for_web", data.image_for_web[0]);
    formData.append("image_for_mobile", data.image_for_mobile[0]);

    const response = await handleBannerUpdateModel(
      formData,
      "web_portal/banners/"
    );

    if (response?.st === true) {
      toast.success("banner updated Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "banner already exists.");
    } else {
      toast.error(response?.msg || "couldn't create banner.");
    }
  };

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  useEffect(() => {
    setValue("title", bannerItem?.title);
    setValue("description", bannerItem?.description);
  }, [bannerItem, model]);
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
    <Model modeltitle="update banners" model={model} handleClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <FormInputText
            inputLable="Add Title"
            inputname="title"
            inputplaceholder="Enter your title"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <FormInputFile
            imageLabel=" Upload Image (WEB)"
            imageName="image_for_web"
            register={register}
            errors={errors}
            multiple={false}
            mandatory={true}
          />
          <FormInputFile
            imageLabel=" Upload Image (mobile)"
            imageName="image_for_mobile"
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

export default UpdaetBanner;
