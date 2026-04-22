"use client";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputText from "@/component/forminputs/FormInputText";
import { Globalcontext } from "@/global/GlobalContext";
import React, { useCallback, useEffect, useState } from "react";
import { useWatch } from "react-hook-form";
import UploadModel from "./UploadModel";
import ImageUploader from "./ImageUploader";
import DocumentView from "./DocumentView";
import useGetData from "@/lib/hooks/useGetData";
import toast from "react-hot-toast";
import Stamp from "./Stamp";
import GSTInfo from "./GSTInfo";
import DocVerification from "./DocVerification";
import { FaStar } from "react-icons/fa6";

function Step1({
  errors,
  register,
  control,
  setProfileImage,
  profileImage,
  setValue,
  getValues,
  docListOption,
  setSerarchvalue,
}: {
  errors: any;
  register: any;
  control: any;
  setProfileImage: any;
  profileImage: any;
  setValue: any;
  getValues: any;
  docListOption: any;
  setSerarchvalue: any;
}) {
  const [hsnModel, setHsnModel] = useState(false);
  const {
    setReload,
    setDocType,
    selectedDoc,
    setSelectedDoc,
    docType,
    isPanVerifed,
  } = Globalcontext();
  // const handlePanVerification = useCallback(() => {
  //   // if (isPanVerifed?.data?.is_pan_verify) {
  //   //   // setValue("name", isPanVerifed?.data?.name_pan_card);
  //   //   setValue("contact_no", isPanVerifed?.data?.mobile_number);
  //   //   setValue("email", isPanVerifed?.data?.email);
  //   // }
  // }, [isPanVerifed]);

  const handleFileChange = (file: any) => {
    setProfileImage(file);
  };

  // Watch multiple keys
  const [kyc_docs_id, stamp_id]: any = useWatch({
    control,
    name: ["kyc_docs_id", "stamp_id"],
  });

  const handleRemoveDoc = (ind: any) => {
    setSelectedDoc([
      ...selectedDoc.slice(0, ind),
      ...selectedDoc.slice(ind + 1, selectedDoc.length),
    ]);
  };

  // const { data: docList }: any = useGetData({
  //   url: "control_panel/RequiredDocumentList/",
  //   payload: {
  //     page_size: 10,
  //     page_number: 1,
  //     search: serarchvalue.trim(),
  //     // purchase_id: searchedId,
  //   },
  //   serarchvalue: serarchvalue,
  // });
  // const docListOption = docList?.data?.results?.map((item: any) => {
  //   return { label: item.label_name, value: item.document_slug };
  // });

  const checkSelectedValue = selectedDoc.some(
    (item: any) => item.type === "doc" && item.name === kyc_docs_id
  );

  // useEffect(() => {
  //   handlePanVerification();
  // }, [handlePanVerification]);

  useEffect(() => {
    if (kyc_docs_id) {
      if (checkSelectedValue) {
        toast.error("allready selected asdocument");
      }
      setDocType({ name: `${kyc_docs_id}`, type: "doc" });
    }
  }, [kyc_docs_id]);

  useEffect(() => {
    if (stamp_id) {
      setDocType({ name: `${stamp_id}`, type: "stamp" });
    }
  }, [stamp_id]);

  return (
    <>
      {kyc_docs_id &&
        (!checkSelectedValue || hsnModel) &&
        docType.type === "doc" && (
          <UploadModel
            setModel={setHsnModel}
            model={hsnModel}
            setValue={setValue}
            accept={[".pdf", ".jpg", ".jpeg"]}
            setValueKey="kyc_docs_id"
          />
        )}

      <div className="h-[calc(100%-70px)] w-full">
        <div className=" py-4 w-full overflow-auto h-full horizontal-scroll ">
          <div className="px-4 mb-3">
            {/* Personal Verification */}
            <div className="w-full mb-5">
              <h1 className="text-[--text-color] text-font20 font-semibold capitalize">
                Personal Verification
              </h1>
           
            </div>
            {/* personal Details */}
            <div className="grid md:grid-cols-[1fr_250px] lg:grid-cols-2 gap-x-5">
              <div className="order-2 md:order-1">
                <div className="grid gap-x-5">
                  <FormInputText
                    inputLable="name"
                    inputname="name"
                    inputplaceholder="Name"
                    register={register}
                    errors={errors}
                    mandatory={true}
                    disabled={isPanVerifed?.data?.is_pan_verify}
                  />
                  <div className="grid gap-x-5 xl:grid-cols-2 ">
                    <FormInputNumber
                      inputLable="Phone Number"
                      inputname="contact_no"
                      inputplaceholder="Enter Phone Number"
                      register={register}
                      errors={errors}
                      mandatory={true}
                    />

                    <FormInputText
                      inputLable="email"
                      inputname="email"
                      inputplaceholder="enter email address"
                      register={register}
                      errors={errors}
                      mandatory={true}
                    />
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2 mb-2 ">
                <ImageUploader
                  file={profileImage}
                  label="Profile image"
                  onFileChange={handleFileChange}
                  handleRemoveImage={() => {
                    setProfileImage(null);
                    const newArr = [...selectedDoc];
                    newArr.pop();
                    setSelectedDoc(newArr);
                  }}
                  accept=".jpg, .jpeg"
                />
                {/* <input
                  type="file"
                  onChange={(e: any) => handleFileChange(e.target.files[0])}
                /> */}
              </div>
            </div>
            {/* DocVerification */}
            <div className="grid gap-x-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
              <div className="col-span-3">
                <DocVerification
                  errors={errors}
                  register={register}
                  control={control}
                  getValues={getValues}
                />
              </div>
            </div>

            {/* Company/GST Information */}

            <GSTInfo
              errors={errors}
              register={register}
              control={control}
              getValues={getValues}
            />

            {/* stamp page Details */}
            <Stamp
              errors={errors}
              register={register}
              setValue={setValue}
              stamp_id={stamp_id}
            />
            <div className="flex justify-start gap-3 overflow-x-auto ">
              {selectedDoc.length > 0 &&
                selectedDoc.map((doc: any, index: number) => {
                  if (doc.type === "stamp") {
                    return (
                      <DocumentView
                        key={doc?.name}
                        name={doc?.name}
                        img={doc?.file}
                        handleRemove={() => handleRemoveDoc(index)}
                      />
                    );
                  }
                })}
            </div>

            {/* document upload */}
            <div className="grid gap-x-5 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
              <div className="col-span-2 md:col-span-2 xl:col-span-1">
                <div className="w-full mb-4">
                  <FormInputSelect
                    selectLabel="Document Type"
                    name="kyc_docs_id"
                    setSelectSearchValue={setSerarchvalue}
                    options={docListOption}
                    errors={errors}
                    control={control}
                    mandatory={true}
                  />
                  <p className="text-red-600 text-xs capitalize text-start -mt-4 flex items-center gap-1">
                    <span className="text-red-500 text-center">*</span> are
                    mandatory documents
                  </p>
                </div>
              </div>
              <div className="mb-4 md:mb-0">
                <div
                  className="w-full mb-1 text-left hidden md:block"
                  style={{ visibility: "hidden" }}
                >
                  cdscfdsff
                </div>
                <button
                  type="button"
                  className="button"
                  onClick={() => {
                    if (!checkSelectedValue) {
                      setHsnModel(!hsnModel);
                      // setDocType([...docType, { type: "doc" }]);
                      setDocType({ name: `${kyc_docs_id}`, type: "doc" });
                    } else {
                      toast.error("allready selected");
                    }
                  }}
                >
                  Upload
                </button>
              </div>
              <div className="flex justify-start gap-3 overflow-x-auto ">
                {selectedDoc.length > 0 &&
                  selectedDoc.map((doc: any, index: number) => {
                    if (doc.type === "doc") {
                      return (
                        <DocumentView
                          key={doc?.name}
                          name={doc?.name}
                          img={doc?.file}
                          handleRemove={() => handleRemoveDoc(index)}
                        />
                      );
                    }
                  })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Step1;
