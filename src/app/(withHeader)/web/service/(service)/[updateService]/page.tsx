"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import React, { useEffect, useState } from "react";
import { IoCloudUploadSharp } from "react-icons/io5";
import toast from "react-hot-toast";
import { useParams, useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import { yupResolver } from "@hookform/resolvers/yup";
import { webServiceSchema } from "@/component/validation/schema/WebSchema";
import * as yup from "yup";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import FormTextEditor from "@/component/forminputs/FormTextEditor";
import FormInputText from "@/component/forminputs/FormInputText";
import {
  handleServiceSubmit,
  handleUpdateServiceSubmit,
} from "@/component/aipcalls/Submit";

type Inputs = yup.InferType<typeof webServiceSchema>;

function UpdateServices() {
  const router = useRouter();
  const [serviceImage, setServiceImage] = useState<File | null>(null);
  const [imageError, setImageError] = useState(false);
  const [selectSearchValue, setSelectSearchValue] = useState("");
  const params = useParams();
  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(webServiceSchema),
  });
  const { data: serviceGroup }: any = useGetDataSelect({
    url: "web_portal/service_group/",
    payload: {
      page_size: 20,
      page_number: 1,
    },
  });
  const serviceGroupOption = serviceGroup?.data?.results
    ?.filter((item: any) => !item.is_deactive) // Filter out deactivated items
    .map((item: any) => ({
      label: item.group_name,
      value: item.servicegroup_id,
    }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setServiceImage(e.target.files[0]);
    }
  };

  const prepareFormData = (data: any) => {
    const formData = new FormData();
    const formFields = {
      title: data.title,
      services_group: data.services_group,
      description: data.description,
    };
    if (serviceImage) {
      formData.append("image", serviceImage);
    }
    formData.append("service_id ", `${params.updateService}`);
    Object.entries(formFields).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });
    return formData;
  };

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    if (!serviceImage) {
      setImageError(true);
      return;
    }

    const formData = prepareFormData(data);
    // const response = await handleServiceSubmit({
    //   formData,
    //   url: "admin_web/service/",
    // });
    const response = await handleUpdateServiceSubmit({
      formData,
      url: "web_portal/service/",
    });
    if (response?.st === true) {
      toast.success(`service updated successfully`);
      reset();
      router.push("/web/service");
    } else {
      toast.error(response?.msg || `Couldn't upadate service`);
    }
  };

  const { data: updateService }: any = useGetDataSelect({
    url: "web_portal/service/",
    payload: {
      page_size: 1,
      page_number: 1,
      service_id: params.updateService,
    },
  });
  useEffect(() => {
    if (updateService?.data?.results?.length > 0) {
      setValue("title", updateService?.data?.results[0]?.title);
      setValue("description", updateService?.data?.results[0]?.description);
      setValue(
        "services_group",
        updateService?.data?.results[0]?.service_group
      );
    }
  }, [updateService]);

  return (
    <Maincontent>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Breadcurm
          title="Service"
          submitbtn="submit"
          isSubmitting={isSubmitting}
          mainlink="Web / "
          thirdlink="Service"
          urlbtn="cancel"
          url="/web/service"
        />
        <div className="w-full h-full">
          <div className="w-full overflow-y-auto horizontal-scroll  h-[calc(100%-62px)]">
            <div className="w-full block h-full md:flex">
              <div className="w-full md:w-[50%] lg:w-[40%] border-e-0 md:border-r md:border-[--border]">
                <div className="h-full ">
                  <div className="w-full px-4 py-5">
                    <FormInputText
                      inputLable="Add Title"
                      inputname="title"
                      inputplaceholder="Add Title"
                      register={register}
                      errors={errors}
                      mandatory={true}
                    />
                  </div>

                  <div className="w-full px-4 py-5 border border-s-0 border-e-0 border-[--border]">
                    <FormInputSelect
                      selectLabel="Select Group"
                      setSelectSearchValue={setSelectSearchValue}
                      setValue={setValue}
                      options={serviceGroupOption}
                      name="services_group"
                      control={control}
                      errors={errors}
                      mandatory={false}
                    />
                  </div>
                  <div className="flex items-center justify-center w-full border-b border-[--border]">
                    <div className="w-full">
                      <h3 className="text-[--text-color] text-font14 mb-2 font-medium px-4 pt-3">
                        Select Image
                      </h3>
                      <label
                        htmlFor="dropzone-file"
                        className="flex flex-col items-center justify-center w-full cursor-pointer"
                      >
                        <div className="flex flex-col items-center justify-center mx-auto pb-6">
                          <IoCloudUploadSharp className="size-9 text-[#105F62] mb-4" />
                          <p className="text-font14 text-[--text-color] font-normal mb-3">
                            Drag and drop an image here or click
                          </p>
                          <div className="text-center flex justify-center mx-auto w-full">
                            <input
                              id="dropzone-file"
                              type="file"
                              className="text-center w-full inptfile"
                              onChange={handleFileChange}
                              accept=".pdf, .jpg, .jpeg, .png"
                            />
                          </div>
                        </div>
                        {!serviceImage && imageError && (
                          <p className="text-font12 font-normal text-[--error] mt-[3px] text-start">
                            Upload Image Here
                          </p>
                        )}
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-[50%] lg:w-[60%] px-4 py-5 h-full overflow-auto ">
                <FormTextEditor
                  style="h-full overflow-y-auto"
                  editorLabel="A great description is unique and relatable."
                  editorName="description"
                  errors={errors}
                  control={control}
                  mandatory={true}
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    </Maincontent>
  );
}

export default UpdateServices;

// "use client";
// import Maincontent from "@/app/maincontent";
// import Breadcurm from "@/component/Breadcurm";
// import Texteditor from "@/component/forminputs/Texteditor";
// import React, { useEffect, useState } from "react";
// import { IoCloudUploadSharp } from "react-icons/io5";
// import { handleUpdateServiceSubmit } from "@/component/aipcalls/Submit";
// import TableSelect from "@/component/inputfield/TableSelect";
// import toast from "react-hot-toast";
// import useGetData from "@/lib/hooks/useGetData";
// import { useParams, useRouter } from "next/navigation";
// import { findLabel } from "@/lib/findlabel/findLabel";
// import useGetDataSelect from "@/lib/hooks/useGetDataSelect";

// function UpdateServices() {
//   const [serviceTitle, setServiceTitle] = useState("");
//   const [serviceImage, setServiceImage] = useState<File | null>(null);
//   const [serviceDescription, setServiceDescription] = useState("");
//   const [serviceGroupId, setServiceGroupId] = useState(null);
//   const [imageError, setImageError] = useState(false);
//   const params = useParams();
//   const router = useRouter();

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files.length > 0) {
//       setServiceImage(e.target.files[0]);
//     }
//   };

//   const handleClear = () => {
//     setServiceTitle("");
//     setServiceImage(null);
//     setServiceDescription("");
//     setImageError(false);
//     setServiceGroupId(null);
//   };

//   const service_id = params.updateService;

//   const handleSubmit = async () => {
//     const formData = new FormData();
//     formData.append("service_id ", `${service_id}`);
//     formData.append("title", serviceTitle);
//     if (serviceImage) {
//       formData.append("image", serviceImage);
//     }
//     formData.append("description", serviceDescription);
//     if (serviceGroupId) {
//       formData.append("service_group", serviceGroupId);
//     }
//     const sreviceSubmit = await handleUpdateServiceSubmit({
//       formData,
//       url: "web_portal/service/",
//     });
//     if (sreviceSubmit && sreviceSubmit.st === true) {
//       toast.success(sreviceSubmit.msg);
//       router.push("/web/service");
//     }
//   };

//   const { data: serviceGroup }: any = useGetDataSelect({
//     url: "web_portal/service_group/",
//     payload: {
//       page_size: 20,
//       page_number: 1,
//     },
//   });

//   const serviceGroupOption = serviceGroup?.data?.results
//     ?.filter((item: any) => !item.is_deactive) // Filter out deactivated items
//     .map((item: any) => ({
//       label: item.group_name,
//       value: item.servicegroup_id,
//     }));
//   const { data: updateService }: any = useGetDataSelect({
//     url: "web_portal/service/",
//     payload: {
//       page_size: 1,
//       page_number: 1,
//       service_id: params.updateService,
//     },
//   });

//   const serviceGroupDataId = updateService?.data?.results[0]?.service_group;

//   useEffect(() => {
//     if (updateService?.data?.results?.length > 0) {
//       setServiceTitle(updateService?.data?.results[0]?.title);
//       setServiceDescription(updateService?.data?.results[0]?.description);
//     }
//   }, [updateService]);

//   return (
//     <Maincontent>
//       <form>
//         <Breadcurm
//           title="Service"
//           previewbtn="preview"
//           submitbtn="submit"
//           mainlink="Web /"
//           thirdlink="Service"
//           // clearbtn="Clear All"
//           handleClear={handleClear}
//           handleSubmit={handleSubmit}
//           backbtn="back"
//           backurl="/web/service"
//         />
//         <div className="w-full h-full">
//           <div className="w-full overflow-y-auto horizontal-scroll  h-[calc(100%-62px)]">
//             <div className="w-full block h-full md:flex">
//               <div className="w-full md:w-[50%] lg:w-[40%] border-e-0 md:border-e md:border-[--border]">
//                 <div className="h-full">
//                   <div className="w-full px-4 py-5">
//                     <h3 className="text-[--text-color] text-font14 mb-2 font-medium">
//                       Add Title
//                     </h3>
//                     <Texteditor
//                       style="h-auto lg:h-[200px]"
//                       setValue={setServiceTitle}
//                       value={serviceTitle}
//                     />
//                     {imageError && !serviceTitle && (
//                       <p className="text-font12 font-normal text-[--error] mt-[3px] text-start">
//                         Please Enter Service Title
//                       </p>
//                     )}
//                   </div>
//                   <div className="w-full px-4 py-5 border border-s-0 border-e-0 border-[--border]">
//                     <h3 className="text-[--text-color] text-font14 mb-2 font-medium">
//                       Select Group
//                     </h3>
//                     <TableSelect
//                       options={serviceGroupOption}
//                       name="service_group"
//                       value={
//                         serviceGroupId
//                           ? {
//                               label: findLabel(
//                                 serviceGroupOption,
//                                 serviceGroupId
//                               ),
//                               value: serviceGroupId,
//                             }
//                           : {
//                               label: findLabel(
//                                 serviceGroupOption,
//                                 serviceGroupDataId
//                               ),
//                               value: serviceGroupDataId,
//                             }
//                       }
//                       onChange={(selectedOption: any) =>
//                         setServiceGroupId(selectedOption.value)
//                       }
//                     />
//                   </div>
//                   <div className="flex items-center justify-center w-full border-b border-[--border]">
//                     <div className="w-full">
//                       <h3 className="text-[--text-color] text-font14 mb-2 font-medium px-4 pt-5">
//                         Select Image
//                       </h3>
//                       <label
//                         htmlFor="dropzone-file"
//                         className="flex flex-col items-center justify-center w-full h-40 cursor-pointer"
//                       >
//                         <div className="flex flex-col items-center justify-center mx-auto pt-5 pb-6">
//                           <IoCloudUploadSharp className="size-9 text-[#105F62] mb-4" />
//                           <p className="text-font14 text-[--text-color] font-normal mb-3">
//                             Drag and drop an image here or click
//                           </p>
//                           <div className="text-center flex justify-center mx-auto w-full">
//                             <input
//                               id="dropzone-file"
//                               type="file"
//                               className="text-center w-full inptfile"
//                               onChange={handleFileChange}
//                               accept=".pdf, .jpg, .jpeg, .png"
//                             />
//                           </div>
//                         </div>
//                         {imageError && !serviceImage && (
//                           <p className="text-font12 font-normal text-[--error] mt-[3px] text-start">
//                             Please Enter Service Title
//                           </p>
//                         )}
//                       </label>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div className="w-full md:w-[50%] lg:w-[60%] px-4 py-5 border-l border-[--border]">
//                 <div className="w-full">
//                   <h3 className="text-[--text-color] text-font14 mb-4 font-medium capitalize">
//                     Service description
//                   </h3>
//                   <Texteditor
//                     style="h-auto lg:h-[200px]"
//                     setValue={setServiceDescription}
//                     value={serviceDescription}
//                   />{" "}
//                   {imageError && !serviceDescription && (
//                     <p className="text-font12 font-normal text-[--error] mt-[3px] text-start">
//                       Please Enter Service Description
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </form>
//     </Maincontent>
//   );
// }

// export default UpdateServices;
