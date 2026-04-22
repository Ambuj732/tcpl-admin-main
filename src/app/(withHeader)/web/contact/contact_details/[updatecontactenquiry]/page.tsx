"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import TableSelect from "@/component/inputfield/TableSelect";
import { contactEnquirySchema } from "@/component/validation/schema/WebSchema";
import useGetData from "@/lib/hooks/useGetData";
import { yupResolver } from "@hookform/resolvers/yup";
import { useParams, useRouter } from "next/navigation";
import { Router } from "next/router";
import React, { useEffect, useState } from "react";
import * as yup from "yup";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import { handleUpdateContactSubmit } from "@/apiSection/web/EnquiryUpdate";

const ceOptions = [
  { value: "NEW", label: "NEW" },
  { value: "PROCESSING", label: "PROCESSING" },
  { value: "RESOLVED", label: "RESOLVED" },
];

type Inputs = yup.InferType<typeof contactEnquirySchema>;

function UpdateContactEnquiry() {
  const params = useParams();
  const router = useRouter();
  const contactId = params.updatecontactenquiry;
  const { data: ContactEnquiry }: any = useGetData({
    url: "web_portal/contact_enquiry/",
    payload: {
      page_size: 1,
      page_number: 1,
      contact_id: contactId,
    },
  });

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(contactEnquirySchema),
  });

  function convertToIST(dateString: any) {
    // Parse the input date string
    const date = new Date(dateString);

    // Set the options for the toLocaleString method
    const options: any = {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    };

    // Convert the date to the desired time zone and format
    const istDate = date.toLocaleString("en-IN", options);

    return istDate;
  }

  useEffect(() => {
    if (ContactEnquiry) {
      setValue("ce_status", ContactEnquiry?.data?.ce_status);
    }
  }, [ContactEnquiry]);

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const formData = new FormData();
    formData.append("contact_enquiry_id", `${contactId}`);
    formData.append("ce_status", data.ce_status);
    const result = await handleUpdateContactSubmit(formData);
    if (result?.st) {
      toast.success(result?.msg);
      router.push("/web/contact/");
    } else {
      toast.error(`${result?.msg}`);
    }
  };

  return (
    <Maincontent>
      <form className="h-full" onSubmit={handleSubmit(onSubmit)}>
        <Breadcurm
          title="Enquiry Details"
          mainlink="web / Contact Enquiry /"
          thirdlink="Enquiry Details"
          submitbtn="update"
          // handleSubmit={handelUpdateContact}
          backbtn="back"
          backurl="/web/contact"
        />
        <div className="w-full h-[calc(100%-60px)] overflow-auto horizontal-scroll">
          <div className="w-full">
            <div className="block md:flex justify-start border-b border-[--border]  h-full ">
              <div className="w-full md:w-[50%] lg:w-[35%] ">
                <div className="w-full px-4 py-4 h-full border-e-0 md:border-e border-[--border]">
                  <h2 className="text-[--text-color] text-font18 lg:text-font20 font-medium mb-5">
                    Enquiry Information
                  </h2>
                  <ul>
                    <li className="mb-3">
                      <label className="mb-2 text-[--text-color] text-font14 font-normal">
                        Name
                      </label>
                      <h4 className="text-[--text-color] text-font16 font-medium">
                        {ContactEnquiry?.data?.ce_name}
                      </h4>
                    </li>
                    <li className="mb-3">
                      <label className="mb-2 text-[--text-color] text-font14 font-normal">
                        Contact Number
                      </label>
                      <h4 className="text-[--text-color] text-font16 font-medium">
                        +91 {ContactEnquiry?.data?.ce_contact_no}
                      </h4>
                    </li>
                    <li className="mb-3">
                      <label className="mb-2 text-[--text-color] text-font14 font-normal">
                        Email ID
                      </label>
                      <h4 className="text-[--text-color] text-font16 font-medium break-words">
                        {ContactEnquiry?.data?.ce_email}
                      </h4>
                    </li>
                    <li className="mb-3">
                      <label className="mb-2 text-[--text-color] text-font14 font-normal">
                        Date
                      </label>
                      <h4 className="text-[--text-color] text-font16 font-medium">
                        {convertToIST(ContactEnquiry?.data?.created_at)}
                      </h4>
                    </li>
                    <li className="mb-3">
                      <FormInputSelect
                        options={ceOptions}
                        name="ce_status"
                        selectLabel="Status"
                        setSelectSearchValue={""}
                        setValue={setValue}
                        errors={errors}
                        control={control}
                        mandatory={true}
                      />
                    </li>
                  </ul>
                </div>
              </div>
              <div className="w-full md:w-[50%] lg:w-[65%] ">
                <div className="w-full  h-full ">
                  <div className="border-b border-[--border] px-4 py-4">
                    <p className="text-[--text-color] text-font14 mb-1">
                      Enquiry Subject
                    </p>
                    <h2 className="text-[--text-color] text-font16 lg:text-font18 font-medium ">
                      {ContactEnquiry?.data?.ce_subject}
                    </h2>
                  </div>
                  <div className="w-full px-4 py-4 overflow-auto horizontal-scroll">
                    <p className="text-[--text-color] text-font14 mb-3">
                      Enquiry message
                    </p>
                    <h6 className="text-[--text-color] text-font15">
                      {ContactEnquiry?.data?.ce_message}
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </Maincontent>
  );
}

export default UpdateContactEnquiry;
