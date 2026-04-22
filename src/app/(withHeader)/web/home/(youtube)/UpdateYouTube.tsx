import React, { useEffect, useRef, useState } from "react";
import Model from "@/component/Model";
import { IoLogoYoutube } from "react-icons/io";
import { Button } from "@/component/Buttons/Button";
import toast from "react-hot-toast";
import { Globalcontext } from "@/global/GlobalContext";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputText from "@/component/forminputs/FormInputText";
import { SubmitHandler, useForm, useWatch } from "react-hook-form";
import FormInputFile from "@/component/forminputs/FormInputFile";
import { handleYoutubeUpdateModel } from "@/apiSection/web/HomeApis";
import { youtubeSchema } from "@/component/validation/schema/WebSchema";
import EscapeKey from "@/component/Buttons/EscapeKey";

type Inputs = yup.InferType<typeof youtubeSchema>;

function UpdateYouTube({
  model,
  setModel,
  setYouTubeItem,
  youTubeItem,
  youTubeId,
}: any) {
  const { setReload } = Globalcontext();
  const [youTubeBgImage, setYouTubeBgImage] = useState(null);
  const [youTubeUrl, setYouTubeUrl] = useState("");

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(youtubeSchema),
  });

  const [youtube_link, youtube_thumbnail_image] = useWatch({
    control,
    name: ["youtube_link", "youtube_thumbnail_image"],
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const formData = new FormData();
    formData.append("youtubevideo_id ", `${youTubeId}`);
    formData.append("video_title", data.video_title);
    formData.append("youtube_link", data.youtube_link);
    formData.append("youtube_thumbnail_image", data.youtube_thumbnail_image[0]);
    const response = await handleYoutubeUpdateModel(
      formData,
      "web_portal/youtubevideo/"
    );
    if (response?.st === true) {
    } else if (response?.st === false) {
      toast.error("youtube already exists.");
    }

    if (response?.st === true) {
      toast.success("youtube updated Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "youtube already exists.");
    } else {
      toast.error(response?.msg || "couldn't update youtube.");
    }
  };

  const handleRedirct = () => {
    if (!errors.youtube_link) window.open(youTubeUrl);
  };

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  useEffect(() => {
    setValue("video_title", youTubeItem?.video_title);
    setValue("youtube_link", youTubeItem?.youtube_link);
  }, [youTubeItem, model]);

  useEffect(() => {
    if (youtube_link) {
      setYouTubeUrl(youtube_link);
    }
    if (youtube_thumbnail_image?.[0]) {
      const file = youtube_thumbnail_image[0];
      const reader: any = new FileReader();
      reader.onloadend = () => {
        setYouTubeBgImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }, [youtube_link, youtube_thumbnail_image, model]);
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
      modeltitle="update Youtube video"
      model={model}
      handleClose={handleClose}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="px-3 py-4">
        <FormInputText
          inputLable="Add Video Title"
          inputname="video_title"
          inputplaceholder="Enter partner name"
          register={register}
          errors={errors}
          mandatory={true}
        />
        <FormInputText
          inputLable="Add YouTube Link"
          inputname="youtube_link"
          inputplaceholder="Enter partner name"
          register={register}
          errors={errors}
          mandatory={true}
        />
        <FormInputFile
          imageLabel="YouTube Thumbnail Image"
          imageName="youtube_thumbnail_image"
          register={register}
          errors={errors}
          multiple={false}
          mandatory={true}
        />
        <div className="w-full  mt-3">
          <h4 className="text-font16 font-semibold text-[--text-color] mb-4">
            YouTube Preview
          </h4>
          <div
            className="border border-[--text-color] rounded-xl w-full min-h-[200px] h-full bg-cover bg-center relative overflow-hidden"
            style={{
              backgroundImage: `url(${
                youTubeBgImage || youTubeItem.youtube_thumbnail_image
              })`,
            }}
          >
            <div className="bg-[--background] min-h-[200px] h-full opacity-70 rounded-xl"></div>
            <div
              onClick={() => handleRedirct()}
              className="play-btn w-[50px] h-[50px] md:w-[60px] md:h-[60px] rounded-full bg-[--green] flex justify-center items-center absolute group-hover:bg-[--green] transition-all duration-300"
            >
              <IoLogoYoutube className="text-[--bg-white] text-font25" />
              <span className="animate-ping absolute inline-flex w-[50px] h-[50px] md:h-[60px] md:w-[60px] rounded-full bg-[--green] "></span>
            </div>
          </div>
        </div>
        <div className="col-span-4 md:col-span-2">
          <div className="flex justify-between items-center gap-x-3 mt-2">
            <Button handleClear={() => reset()} isSubmitting={isSubmitting} />
          </div>
        </div>
      </form>
    </Model>
  );
}

export default UpdateYouTube;
