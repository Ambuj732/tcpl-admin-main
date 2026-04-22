"use client";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm, useWatch } from "react-hook-form";
import { BsFillCloudUploadFill } from "react-icons/bs";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import ImageUploader from "./ImageUploader";
import { Globalcontext } from "@/global/GlobalContext";
import FormInputSelect from "@/component/forminputs/FormInputSelect";

const AgreementOption = [
  { label: "cheque (cheque no)", value: "Agreement" },
  { label: "online (utr no)", value: "Letter" },
  { label: "payment remarks", value: "Other" },
];

function Step2({
  errors,
  register,
  setError,
  setAgrement,
  agrement,
  control,
  setValue,
}: {
  errors: any;
  register: any;
  setError: any;
  agrement: any;
  setAgrement: any;
  control: any;
  setValue: any;
}) {
  const { selectedDoc, setSelectedDoc } = Globalcontext();
  const [aa_amount] = useWatch({
    control,
    name: ["aa_amount"],
  });

  const amount = Number(aa_amount);
  const gst = (amount * 18) / 100;
  const totalAmount = (amount + gst).toFixed(2);

  // const handleFileChange = (file: any) => {
  //   setAgrement(file);
  // };
  return (
    <div className="h-[calc(100%-70px)] w-full">
      <div className=" py-4 w-full overflow-auto h-full horizontal-scroll ">
        <div className="px-4 mb-3">
          <div className="w-full mb-5">
            <h1 className="text-[--text-color] text-font20 font-semibold capitalize">
              Agreement Information
            </h1>
            <p className="text-[--text-color] font-normal text-font14 mb-4">
              Only the following documents listed below will be accepted, all
              other documents will be rejected.
            </p>
          </div>

          <div className="grid grid-cols-12 mt-8 gap-x-5">
            <div className="col-span-full lg:col-span-7">
              <p className="text-[--text-color] font-normal text-font14 mb-2">
                Agreement payment Details
              </p>
              <div className="border border-[--border] w-full mb-4 rounded-md">
                <div className="w-full">
                  {/* agreement amount */}
                  <div className="grid lg:flex justify-between items-center w-full py-1 lg:py-2 px-2 xl:px-5">
                    <h1 className="text-[--text-color] text-font15 md:text-font16 font-semibold">
                      Agreement Amount
                    </h1>
                    <div className="text-[--text-color] text-font15 md:text-font16 font-semibold w-[200px]">
                      {" "}
                      <FormInputNumber
                        inputLable=""
                        inputname="aa_amount"
                        inputplaceholder="Enter Agreement Amount"
                        register={register}
                        errors={errors}
                        mandatory={false}
                      />
                    </div>
                  </div>
                  {/* gst amount calculation */}
                  <div className="grid lg:flex justify-between items-center w-full py-2 px-2 xl:px-5">
                    <div className=" w-full">
                      <h1 className="text-[--text-color] text-font15 md:text-font16 font-semibold">
                        GST Amount <span className="">( 18% ) </span>
                      </h1>
                      <span className="text-[--text-color] text-font14 leading-[23px] font-normal">
                        calculated based on the agreement amount
                      </span>
                    </div>
                    <div className="form-control ">{Number(gst) || 0}</div>
                  </div>
                  {/* payment amount option */}
                  {/* <div className="flex justify-between items-center w-full py-2 px-2 xl:px-5">
                    <h1 className="text-[--text-color] text-font15 md:text-font16 font-semibold">
                      payment option wallet
                    </h1>
                    <div className="text-[--text-color] text-font15 md:text-font16 font-semibold w-[200px]">
                      {" "}
                      <FormInputSelect
                        name=""
                        selectLabel=""
                        setSelectSearchValue={""}
                        setValue={setValue}
                        options={AgreementOption}
                        control={control}
                        errors={errors}
                        mandatory={false}
                      />
                      {/* <FormInputNumber
                        inputLable=""
                        inputname="aa_amount"
                        inputplaceholder="Enter Agreement Amount"
                        register={register}
                        errors={errors}
                        mandatory={false}
                      /> *
                    </div>
                  </div> */}
                </div>
                {/* total amount */}
                <div className="w-full px-3 border-t border-[--border]">
                  <div className="flex justify-between items-center w-full py-2 px-2 xl:px-5">
                    <h1 className="text-[--text-color] text-font15 md:text-font16 font-semibold">
                      Total Amount
                    </h1>
                    <p className="text-[--text-color] text-font15 md:text-font16 font-semibold">
                      {Number(totalAmount) || 0}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="text-[--text-color] text-font15 md:text-font16 font-semibold">
              <FormInputNumber
                inputLable=""
                inputname="gst_amount"
                inputplaceholder="Enter GST Amount"
                register={register}
                errors={errors}
                mandatory={false}
              />
            </div> */}
            {/* <div className="col-span-full md:col-span-5">
              <div className="w-full col-span-12">
                <div className="lg:max-w-[300px] mb-4 w-full">
                  <ImageUploader
                    file={agrement}
                    label="Profile image"
                    onFileChange={handleFileChange}
                    handleRemoveImage={() => {
                      setAgrement(null);
                      const newArr = [...selectedDoc];
                      newArr.pop();
                      setSelectedDoc(newArr);
                    }}
                    accept=".pdf"
                  />
                  {/* <div className="w-full mb-1 text-left">
                    <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                      Product images
                    </label>
                  </div>

                  <div className="flex items-center justify-center w-full h-40  border border-[--border] cursor-pointer rounded-md">
                    <label
                      htmlFor="dropzone-file"
                      className="flex flex-col items-center justify-center w-full "
                    >
                      <div className="flex flex-col items-center justify-center ">
                        <BsFillCloudUploadFill className="text-[--green] text-font30 font-extrabold" />
                        <p className="mb-2 text-sm text-[--text-color] mt-2">
                          Drag and drop a image here or click
                        </p>
                        <div className="button mt-2">Upload</div>
                      </div>
                      <input
                        id="dropzone-file"
                        type="file"
                        className="hidden"
                      />
                    </label>
                  </div> *
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
    // </Maincontent>
  );
}

export default Step2;
