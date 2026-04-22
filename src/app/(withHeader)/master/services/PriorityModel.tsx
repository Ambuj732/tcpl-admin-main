"use client";
import {
  handlePriorityModel,
  handleServicesAddModel,
  handleUpdatePriorityModel,
} from "@/apiSection/master/servicesApis";
import { Button } from "@/component/Buttons/Button";
import EscapeKey from "@/component/Buttons/EscapeKey";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import Model from "@/component/Model";
import { serviceSchema } from "@/component/validation/schema/Master";
import { Globalcontext } from "@/global/GlobalContext";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

const priorityOptions = [
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
];

const prioritySchema = yup.lazy((values) => {
  const priorityFields = Object.keys(values).filter((key) =>
    key.startsWith("priority_"),
  );

  const shape: any = {};

  priorityFields.forEach((fieldName) => {
    shape[fieldName] = yup
      .string()
      .required("Priority is required")
      .test(
        "unique-priority",
        "Each priority must be unique.",
        function (value) {
          if (!value) return true;

          const currentFieldName = this.path;
          const allPriorities = priorityFields
            .filter((field) => field !== currentFieldName)
            .map((field) => values[field])
            .filter((val) => val);

          return !allPriorities.includes(value);
        },
      );
  });

  return yup.object().shape(shape);
});

function PriorityModel({ model, setModel, setAssignAdminModel }: any) {
  const { setReload } = Globalcontext();
  const [priorityData, setPriorityData] = useState([]);

  // const [serviceProviderdata, setServiceProviderdata] = useState([]);

  const {
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors, isSubmitting },
  }: any = useForm({
    mode: "all",
    resolver: yupResolver(prioritySchema),
  });

  const onSubmit: SubmitHandler<any> = async (data) => {
    const SpIds = Object.entries(data)
      .sort((a, b) => Number(a[1]) - Number(b[1]))
      .map(([key]) => Number(key.split("_")[1]));
    const formData = new FormData();
    formData.append("service_id", "2");
    formData.append("priority_ids", SpIds.join(","));
    // Handle the submission with all priority values
    const response = await handleUpdatePriorityModel(formData);
    if (response?.status === "success") {
      toast.success(response?.message);
      setAssignAdminModel(true);
      // reset();
      // setModel(!model);
      // setReload(response);
    } else if (response?.status === "fail") {
      toast.error(response?.msg || "service already exists.");
    } else if (response?.st === false) {
      toast.error(response?.msg || "couldn't create service.");
    }
  };

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  const handlePriority = async () => {
    const formData = new FormData();
    formData.append("service_id", "2");
    formData.append("is_priority ", "true");
    const response = await handlePriorityModel(formData);

    if (response?.status === "success") {
      setPriorityData(response?.data);

      // Set default values for each priority field
      response?.data?.forEach((item: any, index: number) => {
        setValue(`priority_${item.sp_id}`, item.priority);
      });
    } else if (response?.st === false) {
      toast.error(response?.msg || "couldn't create service.");
    }
  };

  useEffect(() => {
    handlePriority();
  }, []);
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

  const isLoading = !priorityData || priorityData?.length === 0;
  return (
    <>
      <Model
        modeltitle="money transfer priority"
        model={model}
        handleClose={handleClose}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          {isLoading ? (
            <div className="w-full flex justify-center items-center py-8">
              <div className="loader border-4 border-[--border] border-t-[--green] rounded-full w-8 h-8 animate-spin"></div>
            </div>
          ) : (
            <div className="p-4">
              <table className="w-full mb-4">
                <thead className="border border-[--border] w-full">
                  <tr>
                    <th className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                      Service Name
                    </th>
                    <th className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                      Priority
                    </th>
                  </tr>
                </thead>
                <tbody className="border border-[--border] w-full">
                  {priorityData?.map((item: any, index: number) => (
                    <tr key={item.sp_id}>
                      <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                        {item.dmt_name}
                      </td>
                      <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                        <FormInputSelect
                          options={priorityOptions}
                          name={`priority_${item.sp_id}`}
                          selectLabel="Priority"
                          setSelectSearchValue=""
                          errors={errors}
                          control={control}
                          mandatory={true}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex justify-between items-center gap-x-3">
                <Button
                  handleClear={() => handleClose()}
                  isSubmitting={isSubmitting}
                  clearValue="close"
                />
              </div>
            </div>
          )}
        </form>
      </Model>
    </>
  );
}

export default PriorityModel;

// "use client";
// import {
//   handlePriorityModel,
//   handleServicesAddModel,
// } from "@/apiSection/master/servicesApis";
// import { Button } from "@/component/Buttons/Button";
// import FormInputSelect from "@/component/forminputs/FormInputSelect";
// import Model from "@/component/Model";
// import { serviceSchema } from "@/component/validation/schema/Master";
// import { Globalcontext } from "@/global/GlobalContext";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { useEffect, useState } from "react";
// import { SubmitHandler, useForm } from "react-hook-form";
// import toast from "react-hot-toast";
// import * as yup from "yup";

// const priorityOptions = [
//   { value: "1", label: "1" },
//   { value: "2", label: "2" },
//   { value: "3", label: "3" },
// ];

// function PriorityModel({ model, setModel }: any) {
//   const { setReload } = Globalcontext();
//   const [priorityData, setPriorityData] = useState([]);

//   const {
//     handleSubmit,
//     reset,
//     control,
//     setValue,

//     formState: { errors, isSubmitting },
//   }: any = useForm({
//     mode: "all",
//     resolver: yupResolver(serviceSchema),
//   });

//   const onSubmit: SubmitHandler<any> = async (data) => {
//     const response = await handleServicesAddModel(
//       data,
//       "control_panel/SaService/"
//     );

//     if (response?.st === true) {
//       toast.success("Service Created Successfully");
//       reset();
//       setModel(!model);
//       setReload(response);
//     } else if (response?.st === "fail") {
//       toast.error(response?.msg || "service already exists.");
//     } else if (response?.st === false) {
//       toast.error(response?.msg || "couldn't create service.");
//     }
//   };

//   const handleClose = () => {
//     setModel(!model);
//     reset();
//   };

//   const handlePriority = async () => {
//     const formData = new FormData();
//     formData.append("service_id", "2");
//     formData.append("is_priority ", "true");
//     const response = await handlePriorityModel(formData);

//     if (response?.status === "success") {
//       setPriorityData(response?.data);
//     } else if (response?.st === false) {
//       toast.error(response?.msg || "couldn't create service.");
//     }
//   };

//   useEffect(() => {
//     handlePriority();
//   }, []);

//   return (
//     <Model
//       modeltitle="money transfer priority"
//       model={model}
//       handleClose={handleClose}
//     >
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <div className="p-4">
//           <table className="w-full mb-4">
//             <thead className="border border-[--border] w-full">
//               <tr>
//                 <th className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
//                   Service Name
//                 </th>
//                 <th className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
//                   Priority
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="border border-[--border] w-full">
//               {priorityData?.map((item: any, index: number) => {
//                 const fieldName = `priority_${item.sp_id}`; // unique field name per service

//                 // set the value once data is loaded
//                 useEffect(() => {
//                   setValue(
//                     fieldName,
//                     priorityOptions.find((opt) => opt.value === item.priority)
//                   );
//                 }, [item.priority, fieldName, setValue]);

//                 return (
//                   <tr key={index}>
//                     <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
//                       {item.dmt_name}
//                     </td>
//                     <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
//                       <FormInputSelect
//                         options={priorityOptions}
//                         name={fieldName} // unique field
//                         selectLabel="Priority"
//                         control={control}
//                         errors={errors}
//                         mandatory={true}
//                         setSelectSearchValue={""}
//                       />
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//             {/* <tbody className="border border-[--border] w-full">
//               {priorityData?.map((item: any, index: number) => (
//                 <tr key={index}>
//                   <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
//                     {item.dmt_name}
//                   </td>
//                   <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
//                     <FormInputSelect
//                       options={priorityOptions}
//                       name="priority"
//                       selectLabel="Priority"
//                       setSelectSearchValue={""}
//                       errors={errors}
//                       control={control}
//                       mandatory={true}
//                     />
//                   </td>
//                 </tr>
//               ))}
//             </tbody> */}
//           </table>

//           <div className="flex justify-between items-center gap-x-3">
//             <Button
//               handleClear={() => handleClose()}
//               isSubmitting={isSubmitting}
//               clearValue="close"
//             />
//           </div>
//         </div>
//       </form>
//     </Model>
//   );
// }

// export default PriorityModel;
