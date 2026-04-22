"use client";
import { handleApproveReject } from "@/apiSection/master/FundRequestApis";
import EscapeKey from "@/component/Buttons/EscapeKey";
import Model from "@/component/Model";
import { Globalcontext } from "@/global/GlobalContext";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";

const ApproveRejectModal = ({
  model,
  setModel,
  ApproveRejectPayload,
  setApproveRejectPayload,
  ApproveRejectMethod,
  setApproveRejectMethod,
}: {
  model: any;
  setModel: any;
  ApproveRejectPayload: any;
  setApproveRejectPayload: any;
  ApproveRejectMethod: any;
  setApproveRejectMethod: any;
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const { setReload } = Globalcontext();

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<any>({
    mode: "all",
    defaultValues: {
      reason: ApproveRejectPayload?.reason || "",
    },
  });

  const onSubmit: SubmitHandler<any> = async (data) => {
    setIsLoading(true);
    const formData = new FormData();

    formData.append("fr_id", ApproveRejectPayload?.fr_id);
    formData.append("request_status", ApproveRejectPayload?.request_status);
    formData.append("reason", data.reason);

    const response = await handleApproveReject(formData);

    if (response?.status === "success") {
      toast.success(response?.msg || response?.message);
      setModel(false);
      setIsLoading(false);
      setApproveRejectMethod("");
      setReload(response);
      reset();
    } else {
      toast.error(response?.msg || response?.message);
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setModel(false);
    reset();
    setApproveRejectPayload({});
    setApproveRejectMethod("");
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
    <Model modeltitle={`${ApproveRejectMethod} Modal`} model={model}>
      <form className="p-3 lg:p-5" onSubmit={handleSubmit(onSubmit)}>
        <p className="text-font14 font-normal text-[--text-color] text-left capitalize mb-2 after:absolute after:text-red-500 after:content-['*'] after:ml-1">
          Reason
        </p>
        <textarea
          {...register("reason", {
            required: "Reason is required",
            // minLength: {
            //   value: 10,
            //   message: "Reason must be at least 10 characters long",
            // },
          })}
          placeholder={`${ApproveRejectMethod} Reason`}
          className="form-control"
        />
        {errors.reason && (
          <p className="text-red-500 text-sm mb-3">{`${errors.reason.message}`}</p>
        )}

        <div className="flex justify-start items-center gap-4">
          <button
            className="button w-full"
            type="button"
            onClick={() => {
              handleClose();
            }}
          >
            Close
          </button>
          <button type="submit" className="button w-full" disabled={isLoading}>
            {isLoading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </Model>
  );
};

export default ApproveRejectModal;

// "use client";
// import { handleApproveReject } from "@/apiSection/master/FundRequestApis";
// import Model from "@/component/Model";
// import { Globalcontext } from "@/global/GlobalContext";
// import React, { useState } from "react";
// import { SubmitHandler, useForm } from "react-hook-form";
// import toast from "react-hot-toast";

// const ApproveRejectModal = ({
//   model,
//   setModel,
//   ApproveRejectPayload,
//   setApproveRejectPayload,
//   ApproveRejectMethod,
//   setApproveRejectMethod,
// }: {
//   model: any;
//   setModel: any;
//   ApproveRejectPayload: any;
//   setApproveRejectPayload: any;
//   ApproveRejectMethod: any;
//   setApproveRejectMethod: any;
// }) => {
//   const [isLoading, setIsLoading] = useState(false);
//   const { setReload } = Globalcontext();

//   const { handleSubmit } = useForm<any>({
//     mode: "all",
//   });

//   const onSubmit: SubmitHandler<any> = async () => {
//     setIsLoading(true);
//     const formData = new FormData();

//     formData.append("fr_id", ApproveRejectPayload?.fr_id);
//     formData.append("request_status", ApproveRejectPayload?.request_status);
//     formData.append("reason", ApproveRejectPayload?.reason);

//     const response = await handleApproveReject(formData);

//     if (response?.status === "success") {
//       toast.success(response.message);
//       setModel(false);
//       setIsLoading(false);
//       setApproveRejectMethod("");
//       setReload(response);
//     } else {
//       toast.error(response?.message);
//       setIsLoading(false);
//     }
//   };

//   return (
//     <Model modeltitle={`${ApproveRejectMethod} Modal`} model={model}>
//       <form className="p-3 lg:p-5" onSubmit={handleSubmit(onSubmit)}>
//         <p className="text-font14 font-normal text-[--text-color] text-left capitalize mb-2 after:absolute after:text-red-500 after:content-['*'] after:ml-1">
//           Reason
//         </p>
//         <textarea
//           name=""
//           id=""
//           onChange={(e: any) => {
//             setApproveRejectPayload({
//               ...ApproveRejectPayload,
//               reason: e.target.value,
//             });
//           }}
//           placeholder={`${ApproveRejectMethod} Reason`}
//           className="form-control mb-3"
//         />

//         <div className="flex justify-start items-center gap-4">
//           <button
//             className="button w-full"
//             type="button"
//             onClick={() => {
//               setModel(false);
//               setApproveRejectMethod("");
//             }}
//           >
//             Close
//           </button>
//           <button type="submit" className="button w-full">
//             {isLoading ? "Submiting..." : "Submit"}
//             {/* Submit */}
//           </button>
//         </div>
//       </form>
//     </Model>
//   );
// };

// export default ApproveRejectModal;
