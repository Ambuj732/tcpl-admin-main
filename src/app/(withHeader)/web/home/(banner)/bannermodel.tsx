"use client";
import { handleBannerAddModel } from "@/apiSection/web/HomeApis";
import { Button } from "@/component/Buttons/Button";
import Model from "@/component/Model";
import { bannerSchema } from "@/component/validation/schema/WebSchema";
import { Globalcontext } from "@/global/GlobalContext";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputText from "@/component/forminputs/FormInputText";
import FormInputFile from "@/component/forminputs/FormInputFile";
import FormTextarea from "@/component/forminputs/FormTextarea";
import { useEffect } from "react";
import EscapeKey from "@/component/Buttons/EscapeKey";

type Inputs = yup.InferType<typeof bannerSchema>;

function Bannermodel({ model, setModel }: any) {
  const { setReload } = Globalcontext();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(bannerSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("image_for_web", data.image_for_web[0]);
    formData.append("image_for_mobile", data.image_for_mobile[0]);

    const response = await handleBannerAddModel(
      formData,
      "web_portal/banners/"
    );
    if (response?.st === true) {
      toast.success("Banner Created Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg);
    } else {
      toast.error("couldn't create banner");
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
    <Model modeltitle="Add banners" model={model} handleClose={handleClose}>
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

export default Bannermodel;
