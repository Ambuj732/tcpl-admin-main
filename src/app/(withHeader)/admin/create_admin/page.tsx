"use client";
import { handleAddAdmin } from "@/apiSection/admin/AdminApi";
import Maincontent from "@/app/maincontent";
import BreadcurmWrapper from "@/component/breadcurm/BreadCurmWrapper";
import { AdminSchema } from "@/component/validation/schema/AdminSchema";
import { Globalcontext } from "@/global/GlobalContext";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import { yupResolver } from "@hookform/resolvers/yup";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import AdminNameAlert from "./AdminNameAlert";
import Step1 from "./Step1";
import Step2 from "./Step2";

type Inputs = yup.InferType<typeof AdminSchema>;

function CreateAdmin() {
  const [step, setStep] = useState("firstpage");
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [nameAlert, setNameAlert] = useState(false);
  const [agrement, setAgrement] = useState<string | null>(null);
  const [serarchvalue, setSerarchvalue] = useState("");
  const { selectedDoc, setSelectedDoc } = Globalcontext();
  const router = useRouter();
  const {
    setValue,
    register,
    handleSubmit,
    getValues,
    control,
    trigger,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(AdminSchema),
  });
  const { data: docList }: any = useGetDataSelect({
    url: "control_panel/RequiredDocumentList/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: serarchvalue.trim(),
      // purchase_id: searchedId,
    },
    serarchvalue: serarchvalue,
  });

  const docListOption = docList?.data?.results?.map((item: any) => {
    return {
      label: item.is_required ? (
        <div className=" ">
          {item.label_name} <span className="text-red-500">*</span>
        </div>
      ) : (
        item.label_name
      ),
      value: item.document_slug,
    };
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("contact_no", data.contact_no);
    formData.append("pan_card_number", data.pan);
    formData.append("aadhaar_card_number", data.aadhar_number);
    formData.append("aa_amount", data.aa_amount);
    formData.append("gst_number", data.gst_number);
    formData.append("state", data.state);
    formData.append("city", data.city);
    formData.append("pincode", data.pincode);
    // formData.append("gst_type", data.gst_type);
    formData.append("company_name", data.company_name);
    // formData.append("gst_amount", data.gst_amount);
    // formData.append("pan", data.pan);
    // formData.append("aadhar_number", data.aadhar_number);
    // formData.append("gst_type", "Regular");
    // formData.append("verification_id", isPanVerifed?.data?.verification_id);
    // formData.append("is_pan_verify", isPanVerifed?.data?.is_pan_verify);
    // formData.append("is_gst_verify", isGSTVerifed?.data?.is_gst_verify);
    // formData.append("company_name", isGSTVerifed?.data?.legal_name_of_business);
    // formData.append("company_name", "koffee");
    // formData.append("pan", isGSTVerifed?.data?.principal_place_address);

    if (profileImage) {
      formData.append("profile_image", profileImage);
    }

    // if (agrement) {
    //   formData.append("agreement_document", agrement);
    // } else {
    //   toast.error("Please upload agreement document");
    //   return;
    // }

    const DocArray = selectedDoc.filter((ele: any) => ele.type === "doc");
    for (const element of DocArray) {
      if (element?.name) {
        formData.append(element?.name, element?.file);
      }
    }
    // !!==================== do not remove this code ================================
    // const newArray = selectedDoc
    //   .filter((e: any) => e.type === "stamp")
    //   .map((e: any) => e.name);
    // const newArrayString = JSON.stringify(newArray);
    // formData.append("stamp_id", newArrayString);

    // const StampArray = selectedDoc.filter((ele: any) => ele.type === "stamp");
    // let stampCount = 0;
    // for (const element of StampArray) {
    //   if (element?.name) {
    //     formData.append(`stamp_file${stampCount}`, element?.file);
    //     stampCount++;
    //   }
    // }
    // !!==================== do not remove this code ================================

    const response = await handleAddAdmin(formData, "control_panel/SaAdmin/");

    if (response?.st === true) {
      toast.success("Admin created successfully");
      router.push("/admin");
    } else if (response?.st === "fail") {
      toast.error(response?.msg);
    } else {
      toast.error(response?.msg || "Admin already exists.");
    }
  };

  const handleNextStep = async () => {
    const DocArray = selectedDoc.filter((ele: any) => ele.type === "doc");
    const StampArray = selectedDoc.filter((ele: any) => ele.type === "stamp");

    const isStepValid = await trigger();

    if (isStepValid) {
      // if (!isGSTVerifed.st || !isPanVerifed.st) {
      //   toast.error("Please verify GST and PAN number");
      //   return;
      // }

      // if (!profileImage) {
      //   toast.error("Please upload profile image");
      //   return;
      // }

      if (
        (getValues("kyc_docs_id") && DocArray.length < 1) ||
        StampArray.length < 0
      ) {
        toast.error("Not all required documents were uploaded ");
        return;
      }

      const docArraySlugs = DocArray?.map((ele: any) => ele.name);
      const requiredDocSlugs = docList?.data?.results
        ?.filter((ele: any) => ele.is_required)
        .map((ele: any) => ele.document_slug);
      // Find missing required documents
      const missingRequiredDocs = requiredDocSlugs.filter(
        (slug: string) => !docArraySlugs.includes(slug)
      );

      if (missingRequiredDocs.length > 0) {
        toast.error("Not all required documents were appended");
        return;
      }

      setValue("firstStep", true);

      setStep("second");
    }
  };

  //   useEffect(() => {
  //     if (keepName) {
  //       setValue("name", isPanVerifed?.data?.name_pan_card);
  //     }
  //   }, [keepName]);

  useEffect(() => {
    setSelectedDoc([]);
  }, []);

  return (
    <>
      <AdminNameAlert setAlertModel={setNameAlert} alertModel={nameAlert} />
      <form className="h-full" onSubmit={handleSubmit(onSubmit)}>
        <Maincontent>
          <BreadcurmWrapper
            title="Add Admin"
            mainlink="admin /"
            thirdlink="create_admin"
          >
            {step === "firstpage" ? (
              <>
                <li>
                  <Link href="/admin" className="button webkit">
                    Cancel
                  </Link>
                </li>
                <li>
                  <a
                    type="button"
                    className="button webkit"
                    onClick={handleNextStep}
                  >
                    Next
                  </a>
                </li>
              </>
            ) : (
              <>
                <li>
                  <button
                    className="button webkit"
                    disabled={isSubmitting}
                    onClick={() => {
                      setStep("firstpage");
                      setValue("firstStep", false);
                    }}
                  >
                    Back
                  </button>
                </li>
                <li>
                  <button
                    className="button webkit"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Loading.." : "Submit"}
                  </button>
                </li>
              </>
            )}
          </BreadcurmWrapper>
          {step === "firstpage" ? (
            <Step1
              errors={errors}
              register={register}
              control={control}
              setProfileImage={setProfileImage}
              profileImage={profileImage}
              setValue={setValue}
              getValues={getValues}
              docListOption={docListOption}
              setSerarchvalue={setSerarchvalue}
            />
          ) : (
            <Step2
              errors={errors}
              register={register}
              setError={setError}
              setAgrement={setAgrement}
              agrement={agrement}
              control={control}
              setValue={setValue}
            />
          )}
        </Maincontent>
      </form>
    </>
  );
}

export default CreateAdmin;

// "use client";
// import React, { useEffect, useState } from "react";
// import Step1 from "./Step1";
// import Step2 from "./Step2";
// import Breadcurm from "@/component/Breadcurm";
// import Maincontent from "@/app/maincontent";
// import {
//   SubmitHandler,
//   useForm,
//   useFormState,
//   useWatch,
// } from "react-hook-form";
// import { AdminSchema } from "@/component/validation/schema/AdminSchema";
// import BreadcurmWrapper from "@/component/breadcurm/BreadCurmWrapper";
// import Link from "next/link";
// import * as yup from "yup";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { Globalcontext } from "@/global/GlobalContext";
// import toast from "react-hot-toast";
// import { handleAddAdmin } from "@/apiSection/admin/AdminApi";
// import AdminNameAlert from "./AdminNameAlert";

// type Inputs = yup.InferType<typeof AdminSchema>;

// function CreateAdmin() {
//   const [step, setStep] = useState("firstpage");
//   const [profileImage, setProfileImage] = useState<string | null>(null);
//   const [nameAlert, setNameAlert] = useState(false);
//   const [keepName, setKeepName] = useState(false);
//   const { selectedDoc, isPanVerifed, isGSTVerifed } = Globalcontext();

//   const {
//     setValue,
//     register,
//     handleSubmit,
//     reset,
//     getValues,
//     control,
//     trigger,
//     formState: { errors, isSubmitting },
//   }: any = useForm<Inputs>({
//     mode: "all",
//     resolver: yupResolver(AdminSchema),
//   });
//   const { isValid } = useFormState({ control });

//   const [name] = useWatch({ control, name: ["name"] });

//   const onSubmit: SubmitHandler<Inputs> = async (data) => {
//     const formData = new FormData();
//     formData.append("name", data.name);
//     formData.append("email", data.email);
//     formData.append("contact_no", data.contact_no);
//     // formData.append("aadhar_number", data.aadhar_number);
//     formData.append("pan", data.pan);
//     formData.append("aadhar_number", data.aadhar_number);
//     formData.append("gst_number", data.gst_number);
//     formData.append("state", data.state);
//     formData.append("city", data.city);
//     formData.append("pincode", data.pincode);
//     formData.append("verification_id", isPanVerifed?.data?.verification_id);
//     formData.append("is_pan_verify", isPanVerifed?.data?.is_pan_verify);
//     formData.append("is_gst_verify", isGSTVerifed?.data?.is_gst_verify);
//     formData.append("company_name", isGSTVerifed?.data?.legal_name_of_business);
//     formData.append("pan", isGSTVerifed?.data?.principal_place_address);

//     if (profileImage) {
//       formData.append("profile_image", profileImage);
//     } else {
//       toast.error("Please upload profile image");
//       return;
//     }

//     const DocArray = [...selectedDoc].filter((ele: any) => ele.type === "doc");

//     if (data?.kyc_docs_id && DocArray.length < 1) {
//       toast.error("Not all documents were appended to the form data!");
//       return;
//     }
//     for (const element of DocArray) {
//       if (element?.name) {
//         formData.append(element?.name, element?.file);
//       }
//     }

//     // let appendCount = 0;

//     // for (const element of DocArray) {
//     //   if (element?.name) {
//     //     formData.append(element?.name, element?.file);
//     //     appendCount++;
//     //   }
//     // }

//     // const newArray = JSON.stringify(
//     //   selectedDoc.filter((e: any) => e.type === "stamp").map((e: any) => e.name)
//     // );
//     // formData.append("stamp_id", newArray);

//     const newArray = selectedDoc
//       .filter((e: any) => e.type === "stamp")
//       .map((e: any) => e.name);

//     const newArrayString = JSON.stringify(newArray);
//     formData.append("stamp_id", newArrayString);

//     const StampArray = [...selectedDoc].filter(
//       (ele: any) => ele.type === "stamp"
//     );

//     let stampCount = 0;
//     for (const element of StampArray) {
//       if (element?.name) {
//         formData.append(`stamp_file${stampCount}`, element?.file);
//       }
//       stampCount++;
//     }

//     if (newArray.length !== stampCount) {
//       toast.error("Not all documents were ");
//       return;
//     }

//     const response = await handleAddAdmin(formData, "control_panel/SaAdmin/");

//     if (response?.st === true) {
//       toast.success("admin Created Successfully");
//     } else if (response?.st === false) {
//       toast.error("admin already exists.");
//     }
//   };

//   const handleNextStep = async () => {
//     const isStepValid = await trigger();

//     if (isStepValid) {
//       if (!isGSTVerifed.st || !isPanVerifed.st) {
//         toast.error("Please verify GST and PAN number");
//         return;
//       }
//       if (!profileImage) {
//         toast.error("Please upload profile image");
//         return;
//       }
//       setStep("second");
//     }
//   };

//   useEffect(() => {
//     if (
//       name !== isPanVerifed?.data?.name_pan_card &&
//       isPanVerifed?.data?.is_pan_verify
//     ) {
//       setNameAlert(!nameAlert);
//     }
//   }, [isPanVerifed]);

//   useEffect(() => {
//     if (keepName) {
//       setValue("name", isPanVerifed?.data?.name_pan_card);
//     }
//   }, [keepName]);

//   return (
//     <>
//       <AdminNameAlert
//         setAlertModel={setNameAlert}
//         alertModel={nameAlert}
//         setKeepName={setKeepName}
//       />
//       <form className="h-full" onSubmit={handleSubmit(onSubmit)}>
//         <Maincontent>
//           <BreadcurmWrapper
//             title="Add Admin"
//             mainlink="admin /"
//             thirdlink="create_admin"
//           >
//             {step === "firstpage" ? (
//               <>
//                 <li>
//                   <Link href={"/admin"} className="button webkit">
//                     cancel
//                   </Link>
//                 </li>
//                 <li>
//                   <button
//                     type="button"
//                     className="button webkit"
//                     onClick={handleNextStep}
//                   >
//                     next
//                   </button>
//                 </li>
//               </>
//             ) : (
//               <>
//                 <li>
//                   <button
//                     className="button webkit"
//                     disabled={isSubmitting}
//                     onClick={() => setStep("firstpage")}
//                   >
//                     back
//                   </button>
//                 </li>
//                 <li>
//                   <button
//                     className="button webkit"
//                     type="submit"
//                     disabled={isSubmitting}
//                   >
//                     Submit
//                   </button>
//                 </li>
//               </>
//             )}
//           </BreadcurmWrapper>
//           {step === "firstpage" ? (
//             <Step1
//               errors={errors}
//               register={register}
//               control={control}
//               setProfileImage={setProfileImage}
//               profileImage={profileImage}
//               setValue={setValue}
//               getValues={getValues}
//             />
//           ) : (
//             <Step2 setStep={setStep} />
//           )}
//         </Maincontent>
//       </form>
//     </>
//   );
// }

// export default CreateAdmin;
