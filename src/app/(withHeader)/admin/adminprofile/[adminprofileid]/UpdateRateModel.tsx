import React, { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import { Button } from "@/component/Buttons/Button";
import FormInputText from "@/component/forminputs/FormInputText";
import Model from "@/component/Model";
import { handleChangeRate } from "@/apiSection/admin/AdminApi";
import { useParams } from "next/navigation";
import { Globalcontext } from "@/global/GlobalContext";
import EscapeKey from "@/component/Buttons/EscapeKey";

// Define TypeScript interfaces
interface Rate {
  charge_type: string;
  rate_type: string;
  minimum: number;
  maximum: number;
  rate: number;
  charge_category: string;
}

interface UpdateRateModelProps {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  item: Rate[];
  setItem: React.Dispatch<React.SetStateAction<Rate[]>>;
  chargesId: number;
}

// Define the validation schema using Yup
const rateSchema = yup.object().shape({
  rates: yup.array().of(
    yup.object().shape({
      rate: yup
        .number()
        .required("Rate is required")
        .typeError("Rate must be a number"),
    })
  ),
});

type Inputs = yup.InferType<typeof rateSchema>;

const UpdateRateModel: React.FC<UpdateRateModelProps> = ({
  model,
  setModel,
  item,
  setItem,
  chargesId,
}) => {
  const { setReload } = Globalcontext();
  const params = useParams();

  // Split the `item` array into two arrays based on charge type
  const chargesForUs = item.filter((rate) => rate.charge_category === "to_us");
  const chargesToProvide = item.filter(
    (rate) => rate.charge_category === "to_provide"
  );

  // Set default values for the form based on the `item` array
  const defaultValues = {
    rates: item
      .filter((rate) => rate.charge_category === "to_provide")
      .map((rate) => ({ rate: rate.rate })),
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Inputs>({
    mode: "all",
    defaultValues,
    resolver: yupResolver(rateSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    // Update the item array with the new rates
    const updatedItems = item
      .filter((item) => item.charge_category === "to_provide")
      .map((item, index) => ({
        ...item,
        rate: data.rates[index].rate,
      }));
    // setItem(updatedItems);

    const formData = new FormData();
    formData.append("sp_id", `${chargesId}`);
    formData.append("charges", JSON.stringify(updatedItems));
    formData.append("admin_id", `${params.adminprofileid}`);

    const response = await handleChangeRate(
      formData,
      `control_panel/admin/serivce-charges/`
    );
    if (response?.st === true) {
      toast.success(response?.msg);
      setModel(false);
      setReload(response);
    } else if (response?.st === false) {
      toast.error(response?.msg);
    } else {
      toast.error(response?.msg);
    }
  };

  useEffect(() => {
    if (errors) {
      if (Array.isArray(errors.rates) && errors.rates.length > 0) {
        errors.rates.forEach((error: any) => {
          if (error?.rate?.message) {
            toast.error(error.rate.message);
          }
        });
      }
    }
  }, [errors]);

  // Reset the form with default values whenever the `model` or `item` changes
  useEffect(() => {
    if (model) {
      reset(defaultValues);
    }
  }, [model, reset]);

  useEffect(() => {
    if (model) {
      EscapeKey({
        Modal: model,
        onClose: () => {
          setModel(false);
        },
      });
    }
  }, [model]);
  return (
    <Model modeltitle="Update Rate" model={model} className="!max-w-[650px]">
      <div className="p-4">
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Table for Charges for Us */}
          <h3 className="text-lg font-semibold mb-2">Charges for Us</h3>
          <table className="w-full border border-collapse border-[--border] mb-4">
            <thead className="bg-[--bg-white]">
              <tr className="!border-b border-[--border]">
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
                  Charge Type
                </th>
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
                  Rate Type
                </th>
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
                  Minimum
                </th>
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
                  Maximum
                </th>
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase !w-[200px]">
                  Rate
                </th>
              </tr>
            </thead>
            <tbody>
              {chargesForUs.map((item) => (
                <tr key={item.charge_type}>
                  <td className="px-4 py-[8px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
                    {item.charge_type}
                  </td>
                  <td className="px-4 py-[8px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
                    {item.rate_type}
                  </td>
                  <td className="px-4 py-[8px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
                    {item.minimum}
                  </td>
                  <td className="px-4 py-[8px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
                    {item.maximum}
                  </td>
                  <td className="px-4 py-[8px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
                    {item.rate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Table for Charges to Provide */}
          <h3 className="text-lg font-semibold mb-2">Charges to Provide</h3>
          <table className="w-full border border-collapse border-[--border] mb-4">
            <thead className="bg-[--bg-white]">
              <tr className="!border-b border-[--border]">
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
                  Charge Type
                </th>
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
                  Rate Type
                </th>
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
                  Minimum
                </th>
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
                  Maximum
                </th>
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase !w-[200px]">
                  Rate
                </th>
              </tr>
            </thead>
            <tbody>
              {chargesToProvide.map((item, index) => (
                <tr key={index}>
                  <td className="px-4 py-[3px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
                    {item.charge_type}
                  </td>
                  <td className="px-4 py-[3px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
                    {item.rate_type}
                  </td>
                  <td className="px-4 py-[3px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
                    {item.minimum}
                  </td>
                  <td className="px-4 py-[3px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
                    {item.maximum}
                  </td>
                  <td className="px-4 py-[3px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
                    <FormInputText
                      inputLable=""
                      inputname={`rates.${index}.rate`}
                      inputplaceholder="Enter the rate charge"
                      register={register}
                      errors={errors}
                      mandatory={false}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-center items-center gap-2">
            <Button
              clearValue="Cancel"
              handleClear={() => setModel(false)}
              isSubmitting={isSubmitting}
            />
          </div>
        </form>
      </div>
    </Model>
  );
};

export default UpdateRateModel;
// import React, { use, useEffect } from "react";
// import { SubmitHandler, useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import toast from "react-hot-toast";
// import { Button } from "@/component/Buttons/Button";
// import FormInputText from "@/component/forminputs/FormInputText";
// import Model from "@/component/Model";
// import { handleChangeRate } from "@/apiSection/admin/AdminApi";
// import { useParams } from "next/navigation";
// import { Globalcontext } from "@/global/GlobalContext";

// // Define TypeScript interfaces
// interface Rate {
//   charge_type: string;
//   rate_type: string;
//   minimum: number;
//   maximum: number;
//   rate: number;
// }

// interface UpdateRateModelProps {
//   model: boolean;
//   setModel: React.Dispatch<React.SetStateAction<boolean>>;
//   item: Rate[];
//   setItem: React.Dispatch<React.SetStateAction<Rate[]>>;
//   chargesId: number;
// }

// // Define the validation schema using Yup
// const rateSchema = yup.object().shape({
//   rates: yup.array().of(
//     yup.object().shape({
//       rate: yup
//         .number()
//         .required("Rate is required")
//         .typeError("Rate must be a number")
//         .positive("Rate must be a positive number"),
//     })
//   ),
// });

// type Inputs = yup.InferType<typeof rateSchema>;

// const UpdateRateModel: React.FC<UpdateRateModelProps> = ({
//   model,
//   setModel,
//   item,
//   setItem,
//   chargesId,
// }) => {
//   const { setReload } = Globalcontext();
//   const params = useParams();

//   // Set default values for the form based on the `item` array
//   const defaultValues = {
//     rates: item.map((rate) => ({ rate: rate.rate })),
//   };

//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//     reset,
//   } = useForm<Inputs>({
//     mode: "all",
//     defaultValues,
//     resolver: yupResolver(rateSchema),
//   });

//   const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
//     // Update the item array with the new rates
//     const updatedItems = item.map((item, index) => ({
//       ...item,
//       rate: data.rates[index].rate,
//     }));

//     setItem(updatedItems);

//     const formData = new FormData();
//     formData.append("sp_id", `${chargesId}`);
//     formData.append("charges", JSON.stringify(updatedItems));
//     formData.append("admin_id", `${params.adminprofileid}`);

//     const response = await handleChangeRate(
//       formData,
//       `control_panel/admin/serivce-charges/`
//     );
//     if (response?.st === true) {
//       toast.success(response?.msg);
//       setModel(false);
//       setReload(response);
//     } else if (response?.st === false) {
//       toast.error(response?.msg);
//     } else {
//       toast.error(response?.msg);
//     }
//     // setModel(false); // Close the modal after submission
//   };

//   useEffect(() => {
//     if (errors) {
//       if (Array.isArray(errors.rates) && errors.rates.length > 0) {
//         errors.rates.forEach((error: any) => {
//           if (error?.rate?.message) {
//             toast.error(error.rate.message);
//           }
//         });
//       }
//     }
//   }, [errors]);

//   // Reset the form with default values whenever the `model` or `item` changes
//   useEffect(() => {
//     if (model) {
//       reset(defaultValues);
//     }
//   }, [model, item, reset]);

//   return (
//     <Model modeltitle="Update Rate" model={model} className="!max-w-[650px]">
//       <div className="p-4">
//         <form onSubmit={handleSubmit(onSubmit)}>
//           <table className="w-full border border-collapse border-[--border] mb-2">
//             <thead className="bg-[--bg-white]">
//               <tr className="!border-b border-[--border]">
//                 <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
//                   Charge Type
//                 </th>
//                 <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
//                   Rate Type
//                 </th>
//                 <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
//                   Minimum
//                 </th>
//                 <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase">
//                   Maximum
//                 </th>
//                 <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase !w-[200px]">
//                   Rate
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {item.map((item, index) => (
//                 <tr key={index}>
//                   <td className="px-4 py-[3px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
//                     {item.charge_type}
//                   </td>
//                   <td className="px-4 py-[8px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
//                     {item.rate_type}
//                   </td>
//                   <td className="px-4 py-[8px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
//                     {item.minimum}
//                   </td>
//                   <td className="px-4 py-[8px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
//                     {item.maximum}
//                   </td>
//                   <td className="px-4 py-[8px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-medium border-l">
//                     <FormInputText
//                       inputLable=""
//                       inputname={`rates.${index}.rate`}
//                       inputplaceholder="Enter the rate charge"
//                       register={register}
//                       errors={errors}
//                       mandatory={false}
//                     />
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//           <div className="flex justify-center items-center gap-2">
//             <Button
//               clearValue="Cancel"
//               handleClear={() => setModel(false)}
//               isSubmitting={isSubmitting}
//             />
//           </div>
//         </form>
//       </div>
//     </Model>
//   );
// };

// export default UpdateRateModel;
