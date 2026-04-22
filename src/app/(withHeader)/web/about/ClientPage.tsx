"use client";
import Breadcurm from "@/component/Breadcurm";
import Tabs from "@/component/Tabs";
import Texteditor from "@/component/forminputs/Texteditor";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import FormTextEditor from "@/component/forminputs/FormTextEditor";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { aboutUsSchema } from "@/component/validation/schema/WebSchema";
import { SubmitHandler, useForm } from "react-hook-form";
import { handleAboutUsSubmit } from "@/apiSection/web/AboutUs";

type Inputs = yup.InferType<typeof aboutUsSchema>;

const tab = [
  { id: 1, tb: "About us", setvalue: "about us" },
  { id: 2, tb: "Our Focus", setvalue: "our focus" },
  { id: 3, tb: "Our Mission", setvalue: "our mission" },
  { id: 4, tb: "Our Vision", setvalue: "our vision" },
];

function ClientPage({ getData }: any) {
  const [aboutTab, setAboutTab] = useState("about us");

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    getValues,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(aboutUsSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const fieldsToCheck = [
      "about_us_desc",
      "our_focus_desc",
      "our_mission_desc",
      "our_vision_desc",
    ];
    for (const field of fieldsToCheck) {
      if (data[field] === "<p><br></p>") {
        const fieldName = field.replace(/_desc$/, "").replace(/_/g, " ");
        toast.error(`${fieldName} cannot be empty.`);
        return;
      }
    }

    const aboutData = await handleAboutUsSubmit(data, "web_portal/aboutUs/");

    if (aboutData && aboutData.st === true) {
      toast.success("About Us Updated Successfully");
    }
  };

  useEffect(() => {
    if (errors) {
      for (const [key] of Object.entries(errors)) {
        toast.error(errors[key].message);
        break;
      }
    }
  }, [errors]);

  useEffect(() => {
    if (getData) {
      Object.keys(getData.data).forEach((key) => {
        const value = getData.data[key];
        if (value === "<p><br></p>") {
          setValue(key, "");
        } else {
          setValue(key, value);
        }
      });
    }
  }, [getData]);
  return (
    <form className="overflow-hidden h-full" onSubmit={handleSubmit(onSubmit)}>
      <Breadcurm
        title="about us"
        // previewbtn="preview"
        submitbtn="submit"
        mainlink="Web /"
        secondlink="About us /"
        thirdlink={`${aboutTab}`}
        handleSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
      <Tabs setAboutTab={setAboutTab} aboutTab={aboutTab} array={tab} />
      {aboutTab === "about us" && (
        <div className="w-full overflow-auto horizontal-scroll lg:h-full h-[calc(100%-94px)] p-3">
          <FormTextEditor
            editorLabel=""
            editorName="about_us_desc"
            style="w-full h-auto"
            errors={errors}
            control={control}
            mandatory={false}
          />
          {/* <div className="w-full px-4 py-5 ">
            <p className="text-[--text-color] text-font13 font-semibold mb-2 uppercase">
              about us
            </p>
            <Texteditor setValue={setAboutUsValue} value={aboutUsValue} />
          </div> */}
        </div>
      )}{" "}
      {aboutTab === "our focus" && (
        <div className="w-full overflow-auto horizontal-scroll lg:h-full h-[calc(100%-94px)]  p-3 ">
          <FormTextEditor
            editorLabel=""
            editorName="our_focus_desc"
            style="w-full h-auto"
            errors={errors}
            control={control}
            mandatory={false}
          />
          {/* <div className="w-full h-full px-4 py-5 ">
            <p className="text-[--text-color] text-font13 font-semibold mb-2 uppercase">
              our focus
            </p>
            <Texteditor
              setValue={setOurFocusValue}
              value={ourFocusValue}
              style="h-[calc(100%-94px)]  px-4 py-5"
            />
          </div> */}
        </div>
      )}{" "}
      {aboutTab === "our mission" && (
        <div className="w-full overflow-auto horizontal-scroll lg:h-full h-[calc(100%-94px)]  p-3">
          <FormTextEditor
            editorLabel=""
            editorName="our_mission_desc"
            style="w-full h-auto"
            errors={errors}
            control={control}
            mandatory={false}
          />
          {/* <div className="w-full px-4 py-5 ">
            <p className="text-[--text-color] text-font13 font-semibold mb-2 uppercase">
              our mission
            </p>
            <Texteditor setValue={setOurMissionValue} value={ourMissionValue} />
          </div> */}
        </div>
      )}{" "}
      {aboutTab === "our vision" && (
        <div className="w-full overflow-auto horizontal-scroll lg:h-full h-[calc(100%-94px)] p-3">
          <FormTextEditor
            editorLabel=""
            editorName="our_vision_desc"
            style="w-full h-auto"
            errors={errors}
            control={control}
            mandatory={false}
          />
          {/* <div className="w-full px-4 py-5 ">
            <p className="text-[--text-color] text-font13 font-semibold mb-2 uppercase">
              our vision
            </p>
            <Texteditor setValue={setOurVisionValue} value={ourVisionValue} />
          </div> */}
        </div>
      )}
    </form>
  );
}

export default ClientPage;
