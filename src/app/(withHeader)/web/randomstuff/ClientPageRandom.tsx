"use client";
import Breadcurm from "@/component/Breadcurm";
import Tabs from "@/component/Tabs";
import Texteditor from "@/component/forminputs/Texteditor";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { randomStuffSchema } from "@/component/validation/schema/WebSchema";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import FormTextEditor from "@/component/forminputs/FormTextEditor";
import { handleRandomstuffSubmit } from "@/apiSection/web/RandomStuff";

type Inputs = yup.InferType<typeof randomStuffSchema>;

const tab = [
  { id: 1, tb: "Privacy Policy", setvalue: "Privacy policy" },
  { id: 2, tb: "Terms & Conditions", setvalue: "Terms & Conditions" },
  { id: 3, tb: "Refund & Cancelation", setvalue: "Refund & Cancelation" },
];

function ClientPageRandom({ getData }: any) {
  const [randomStuffValue, setRandomStuffValue] = useState("");
  const [TermsValue, setTermsValue] = useState("");
  const [refundValue, setRefundValue] = useState("");
  const [randomStuff, setRandomStuff] = useState("Privacy policy");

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
    resolver: yupResolver(randomStuffSchema),
  });

  const onSubmit = async (data: any) => {
    const fieldsToCheck = [
      "privacy_policy_desc",
      "terms_of_service_desc",
      "cancellation_policy_desc",
    ];
    for (const field of fieldsToCheck) {
      if (data[field] === "<p><br></p>" || data[field] === "<h5><br></h5>") {
        const fieldName = field.replace(/_desc$/, "").replace(/_/g, " ");
        toast.error(`${fieldName} cannot be empty.`);
        return;
      }
    }

    const randomStuffData = await handleRandomstuffSubmit(
      data,
      "web_portal/randomstuff/"
    );

    if (randomStuffData && randomStuffData.st === true) {
      toast.success("Random Stuff Updated Successfully");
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
      {" "}
      <Breadcurm
        title="Random stuff"
        // previewbtn="preview"
        submitbtn="submit"
        mainlink="Web /"
        secondlink="Random stuff /"
        thirdlink={`${randomStuff}`}
        isSubmitting={isSubmitting}
      />{" "}
      <Tabs setAboutTab={setRandomStuff} aboutTab={randomStuff} array={tab} />
      {randomStuff === "Privacy policy" && (
        <div className="w-full overflow-auto horizontal-scroll  h-[calc(100%-94px)]">
          <div className="p-3 w-full">
            <FormTextEditor
              editorLabel=""
              editorName="privacy_policy_desc"
              style="w-full h-auto"
              errors={errors}
              control={control}
              mandatory={false}
            />
          </div>
          {/* 
            <Texteditor
              style="h-auto lg:h-[200px]"
              setValue={setRandomStuffValue}
              value={randomStuffValue}
            />
          */}
        </div>
      )}{" "}
      {randomStuff === "Terms & Conditions" && (
        <div className="w-full overflow-auto horizontal-scroll  h-[calc(100%-94px)]">
          <div className="p-3 w-full">
            <FormTextEditor
              editorLabel=""
              editorName="terms_of_service_desc"
              style="w-full h-auto"
              errors={errors}
              control={control}
              mandatory={false}
            />
            {/* <Texteditor
              style="h-auto lg:h-[200px]"
              setValue={setTermsValue}
              value={TermsValue}
            /> */}
          </div>
        </div>
      )}{" "}
      {randomStuff === "Refund & Cancelation" && (
        <div className="w-full overflow-auto horizontal-scroll  h-[calc(100%-94px)]">
          <div className="p-3 w-full">
            <FormTextEditor
              editorLabel=""
              editorName="cancellation_policy_desc"
              style="w-full h-auto"
              errors={errors}
              control={control}
              mandatory={false}
            />
            {/* <Texteditor
              style="h-auto lg:h-[200px]"
              setValue={setRefundValue}
              value={refundValue}
            /> */}
          </div>
        </div>
      )}
    </form>
  );
}

export default ClientPageRandom;
