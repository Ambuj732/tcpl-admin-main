"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputText from "@/component/forminputs/FormInputText";
import { Globalcontext } from "@/global/GlobalContext";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { AiOutlineBank } from "react-icons/ai";
import { BsCash } from "react-icons/bs";
import { PiHandDeposit } from "react-icons/pi";
import * as yup from "yup";
import VerifyImg from "../../../../../../../public/image/verify.svg";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import {
  handleBankListAdd,
  handleBankListUpdate,
} from "@/apiSection/master/FundRequestApis";
import useGetData from "@/lib/hooks/useGetData";

// Base schema for always required fields
const baseSchema = yup.object().shape({
  bank_name: yup.string().required("Bank Name is required"),
  ifsc_code: yup.string().required("IFSC Code is required"),
  branch_name: yup.string().required("Branch Name is required"),
  account_type: yup.string().required("Account Type is required"),
  account_number: yup.string().required("Account Number is required"),
});

// Function to create dynamic schema based on selected methods
const createDynamicSchema = (selectedMethods: any) => {
  let dynamicSchema: any = baseSchema;

  Object.keys(selectedMethods).forEach((method: any) => {
    if (selectedMethods[method]) {
      dynamicSchema = dynamicSchema.shape({
        [`${method}_minimum_amount`]: yup
          .string()
          .required(`${method.replace("_", " ")} Minimum Amount is required`),
        [`${method}_maximum_amount`]: yup
          .string()
          .required(`${method.replace("_", " ")} Maximum Amount is required`),
        [`${method}_Charge`]: yup
          .string()
          .required(`${method.replace("_", " ")} Charge is required`),
        [`${method}_charge_type`]: yup
          .string()
          .required(`${method.replace("_", " ")} Charge Type is required`),
        [`${method}_hsn_sac`]: yup
          .string()
          .required(`${method.replace("_", " ")}  hsn sac Type is required`),
      });
    }
  });

  return dynamicSchema;
};

// type Inputs = yup.InferType<typeof bankAddSchema>;

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
];

interface DepositOptionProps {
  name: string;
  isSelected: boolean;
  icon: JSX.Element;
  label: string;
  onClick: () => void;
}

const VerifyButton = ({ isSelected }: { isSelected: boolean }) => {
  return (
    <Image
      src={VerifyImg}
      alt="verify"
      width={17}
      height={17}
      className={`${isSelected ? "block" : "hidden"} absolute left-1 top-1`}
    />
  );
};

const DepositOption: React.FC<DepositOptionProps> = ({
  name,
  isSelected,
  icon,
  label,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="flex justify-center items-center flex-col border rounded-md p-2 w-[100px] hover:border-[--darkBlue] relative h-[90px]"
    >
      <VerifyButton isSelected={isSelected} />
      <div className="size-[40px]">{icon}</div>
      <p className="text-xs text-center">{label}</p>
    </div>
  );
};

// Use the dynamic schema in your component
const BankAddPage: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const { setReload } = Globalcontext();

  // Selected deposit methods
  const [selectSearchValue, setSelectSearchValue]: any = useState("");
  const [SelectedMethod, setSelectedMethod]: any = useState({
    counter_deposit: false,
    cdm_deposit: false,
    online_transaction: false,
  });

  // Dynamic charge values
  const [charges, setCharges] = useState({
    counter_deposit: {
      minimum_amount: "",
      maximum_amount: "",
      Charge: "",
      charge_type: "",
      hsn_sac: "",
    },
    cdm_deposit: {
      minimum_amount: "",
      maximum_amount: "",
      Charge: "",
      charge_type: "",
      hsn_sac: "",
    },
    online_transaction: {
      minimum_amount: "",
      maximum_amount: "",
      Charge: "",
      charge_type: "",
      hsn_sac: "",
    },
  });

  const { data: hsndata }: any = useGetDataSelect({
    url: "control_panel/hsnsac/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: selectSearchValue.trim(),
    },
    serarchvalue: selectSearchValue,
  });
  const { data: bankData }: any = useGetData({
    url: "control_panel/admin/banks/bank-details/",
    payload: {
      page_size: 1,
      page_number: 1,
      bank_details_id: params.addBank,
    },
  });

  const hsnoption = hsndata?.data?.results?.map((item: any) => {
    return {
      value: item.hsnsac_id,
      label: `${item.hsnsac_code} (${item.tax_rate}%)`,
    };
  });

  // Create the dynamic schema based on the selected methods
  const bankAddSchema = createDynamicSchema(SelectedMethod);
  type Inputs = yup.InferType<typeof bankAddSchema>;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    getValues,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(bankAddSchema),
  });

  const counterDepositMin = watch("counter_deposit_minimum_amount");
  const counterDepositMax = watch("counter_deposit_maximum_amount");
  const counterDepositCharge = watch("counter_deposit_Charge");
  const counterDepositChargeType = watch("counter_deposit_charge_type");
  const counterDepositHsnSac = watch("counter_deposit_hsn_sac");

  // CDM
  const cdmDepositMin = watch("cdm_deposit_minimum_amount");
  const cdmDepositMax = watch("cdm_deposit_maximum_amount");
  const cdmDepositCharge = watch("cdm_deposit_Charge");
  const cdmDepositChargeType = watch("cdm_deposit_charge_type");
  const cdmDepositHsnSac = watch("cdm_deposit_hsn_sac");

  const {
    online_transaction_charge_type,
    online_transaction_minimum_amount,
    online_transaction_maximum_amount,
    online_transaction_Charge,
    online_transaction_hsn_sac,
  } = watch();

  useEffect(() => {
    setCharges((prev) => ({
      counter_deposit: SelectedMethod?.counter_deposit
        ? {
            minimum_amount: counterDepositMin ?? "",
            maximum_amount: counterDepositMax ?? "",
            Charge: counterDepositCharge ?? "",
            charge_type: counterDepositChargeType ?? "",
            hsn_sac: counterDepositHsnSac ?? "",
          }
        : prev.counter_deposit,

      cdm_deposit: SelectedMethod?.cdm_deposit
        ? {
            minimum_amount: cdmDepositMin ?? "",
            maximum_amount: cdmDepositMax ?? "",
            Charge: cdmDepositCharge ?? "",
            charge_type: cdmDepositChargeType ?? "",
            hsn_sac: cdmDepositHsnSac ?? "",
          }
        : prev.cdm_deposit,

      online_transaction: SelectedMethod?.online_transaction
        ? {
            minimum_amount: online_transaction_minimum_amount ?? "",
            maximum_amount: online_transaction_maximum_amount ?? "",
            Charge: online_transaction_Charge ?? "",
            charge_type: online_transaction_charge_type ?? "",
            hsn_sac: online_transaction_hsn_sac ?? "",
          }
        : prev.online_transaction,
    }));
  }, [
    counterDepositMin,
    counterDepositMax,
    counterDepositCharge,
    counterDepositChargeType,
    counterDepositHsnSac,
    SelectedMethod,
    cdmDepositMin,
    cdmDepositMax,
    cdmDepositCharge,
    cdmDepositChargeType,
    cdmDepositHsnSac,
    online_transaction_Charge,
    online_transaction_maximum_amount,
    online_transaction_minimum_amount,
    online_transaction_charge_type,
    online_transaction_hsn_sac,
  ]);

  // useEffect(() => {
  //   let updatedCharges = {
  //     counter_deposit: {
  //       minimum_amount: "",
  //       maximum_amount: "",
  //       Charge: "",
  //       charge_type: "",
  //     },
  //     cdm_deposit: {
  //       minimum_amount: "",
  //       maximum_amount: "",
  //       Charge: "",
  //       charge_type: "",
  //     },
  //     online_transaction: {
  //       minimum_amount: "",
  //       maximum_amount: "",
  //       Charge: "",
  //       charge_type: "",
  //     },
  //   };
  //   if (SelectedMethod?.counter_deposit) {
  //     updatedCharges.counter_deposit = {
  //       minimum_amount: abc?.counter_deposit_minimum_amount ?? "",
  //       maximum_amount: abc?.counter_deposit_maximum_amount ?? "",
  //       Charge: abc?.counter_deposit_Charge ?? "",
  //       charge_type: abc?.counter_deposit_charge_type ?? "",
  //     };
  //   }

  //   if (SelectedMethod?.cdm_deposit) {
  //     updatedCharges.cdm_deposit = {
  //       minimum_amount: "",
  //       maximum_amount: "",
  //       Charge: "",
  //       charge_type: "",
  //     };
  //   }

  //   if (SelectedMethod?.online_transaction) {
  //     updatedCharges.online_transaction = {
  //       minimum_amount: "",
  //       maximum_amount: "",
  //       Charge: "",
  //       charge_type: "",
  //     };
  //   }

  //   setCharges(updatedCharges);
  // }, [abc]);
  const toggleMethod = (method: keyof typeof SelectedMethod) => {
    setSelectedMethod((prev: any) => ({
      ...prev,
      [method]: !prev[method],
    }));
  };

  const handleSubmission: SubmitHandler<Inputs> = async (data: any) => {
    const formData: any = new FormData();
    formData.append("bank_name", data.bank_name);
    formData.append("ifsc_code", data.ifsc_code);
    formData.append("branch_name", data.branch_name);
    formData.append("account_type", data.account_type);
    formData.append("account_number", data.account_number);
    formData.append("deposite_category", JSON.stringify(SelectedMethod));

    // Append charges directly
    formData.append("cdm_charges", JSON.stringify(charges.cdm_deposit));
    formData.append("counter_charges", JSON.stringify(charges.counter_deposit));
    formData.append(
      "online_charges",
      JSON.stringify(charges.online_transaction)
    );

    if (Number(params.addBank) > 0) {
      formData.append("bank_details_id", params.addBank);
    }

    const response =
      Number(params.addBank) > 0
        ? await handleBankListUpdate(
            formData,
            "control_panel/admin/banks/bank-details/"
          )
        : await handleBankListAdd(
            formData,
            "control_panel/admin/banks/bank-details/"
          );

    if (response?.status === "success") {
      toast.success(response.message);
      // reset();
      setReload(response);
      setSelectedMethod({
        counter_deposit: false,
        cdm_deposit: false,
        online_transaction: false,
      });
      setCharges({
        counter_deposit: {
          minimum_amount: "",
          maximum_amount: "",
          Charge: "",
          charge_type: "",
          hsn_sac: "",
        },
        cdm_deposit: {
          minimum_amount: "",
          maximum_amount: "",
          Charge: "",
          hsn_sac: "",
          charge_type: "",
        },
        online_transaction: {
          minimum_amount: "",
          maximum_amount: "",
          Charge: "",
          hsn_sac: "",
          charge_type: "",
        },
      });
      router.push("/depositesmanagement/banks");
    } else {
      toast.error(response?.message);
    }
  };

  useEffect(() => {
    if (Number(params.addBank) > 0 && bankData.status === "success") {

      // Set basic bank details
      setValue("bank_name", bankData?.data?.bank_name);
      setValue("branch_name", bankData?.data?.branch_name);
      setValue("account_type", bankData?.data?.account_type);
      setValue("ifsc_code", bankData?.data?.ifsc_code);
      setValue("account_number", bankData?.data?.account_number);

      // Set selected deposit methods
      setSelectedMethod(bankData?.data?.deposite_category);

      // Set charges for each deposit method
      if (bankData?.data?.deposite_category?.counter_deposit) {
        setValue(
          "counter_deposit_minimum_amount",
          bankData?.data?.counter_charges?.minimum_amount || ""
        );
        setValue(
          "counter_deposit_maximum_amount",
          bankData?.data?.counter_charges?.maximum_amount || ""
        );
        setValue(
          "counter_deposit_Charge",
          bankData?.data?.counter_charges?.Charge || ""
        );
        setValue(
          "counter_deposit_charge_type",
          bankData?.data?.counter_charges?.charge_type || ""
        );
        setValue(
          "counter_deposit_hsn_sac",
          bankData?.data?.counter_charges?.hsn_sac || ""
        );
      }

      if (bankData?.data?.deposite_category?.cdm_deposit) {
        setValue(
          "cdm_deposit_minimum_amount",
          bankData?.data?.cdm_charges?.minimum_amount || ""
        );
        setValue(
          "cdm_deposit_maximum_amount",
          bankData?.data?.cdm_charges?.maximum_amount || ""
        );
        setValue(
          "cdm_deposit_Charge",
          bankData?.data?.cdm_charges?.Charge || ""
        );
        setValue(
          "cdm_deposit_charge_type",
          bankData?.data?.cdm_charges?.charge_type || ""
        );
        setValue(
          "cdm_deposit_hsn_sac",
          bankData?.data?.cdm_charges?.hsn_sac || ""
        );
      }

      if (bankData?.data?.deposite_category?.online_transaction) {
        setValue(
          "online_transaction_minimum_amount",
          bankData?.data?.online_charges?.minimum_amount || ""
        );
        setValue(
          "online_transaction_maximum_amount",
          bankData?.data?.online_charges?.maximum_amount || ""
        );
        setValue(
          "online_transaction_Charge",
          bankData?.data?.online_charges?.Charge || ""
        );
        setValue(
          "online_transaction_charge_type",
          bankData?.data?.online_charges?.charge_type || ""
        );
        setValue(
          "online_transaction_hsn_sac",
          bankData?.data?.online_charges?.hsn_sac || ""
        );
      }
    }
  }, [bankData, params.addBank]);
  return (
    <Maincontent>
      <form onSubmit={handleSubmit(handleSubmission)} className="h-full">
        <Breadcurm
          title="Banks"
          mainlink="documents / "
          thirdlink="banks LIST "
          clearbtn="cancel"
          handleClear={() => router.push(`/depositesmanagement/banks`)}
          submitbtn="sumbit"
        />

        <div className="p-4 bg-[--white] h-[calc(100%-50px)] overflow-y-auto">
          <div>
            <h1
              className={`text-font14 font-normal text-[--text-color] text-left capitalize relative after:absolute after:text-red-500 mb-2`}
            >
              Select Deposit Category
            </h1>
            <div className="flex justify-start items-center gap-5 mb-3">
              <DepositOption
                name="counter"
                isSelected={SelectedMethod.counter_deposit}
                icon={<BsCash className="text-[--darkBlue] size-full" />}
                label="Counter Deposit"
                onClick={() => toggleMethod("counter_deposit")}
              />
              <DepositOption
                name="cdm"
                isSelected={SelectedMethod.cdm_deposit}
                icon={<PiHandDeposit className="text-[--darkBlue] size-full" />}
                label="CDM Deposit"
                onClick={() => toggleMethod("cdm_deposit")}
              />
              <DepositOption
                name="online"
                isSelected={SelectedMethod.online_transaction}
                icon={<AiOutlineBank className="text-[--darkBlue] size-full" />}
                label="Online Transfer"
                onClick={() => toggleMethod("online_transaction")}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2">
            <FormInputText
              inputLable="Bank Name"
              inputname="bank_name"
              inputplaceholder="Bank Name"
              register={register}
              errors={errors}
              mandatory
            />
            <FormInputText
              inputLable="IFSC Code"
              inputname="ifsc_code"
              inputplaceholder="IFSC Code"
              register={register}
              errors={errors}
              mandatory
            />
            <FormInputText
              inputLable="Branch Name"
              inputname="branch_name"
              inputplaceholder="Branch Name"
              register={register}
              errors={errors}
              mandatory
            />
            <FormInputText
              inputLable="Account Type"
              inputname="account_type"
              inputplaceholder="Account Type"
              register={register}
              errors={errors}
              mandatory
            />
            <FormInputText
              inputLable="Account Number"
              inputname="account_number"
              inputplaceholder="Account Number"
              register={register}
              errors={errors}
              mandatory={true}
            />

            {Object.keys(SelectedMethod).map((method) => {
              return SelectedMethod[method] ? (
                <React.Fragment key={method}>
                  <div className="col-span-full">
                    <p className="text-font16 font-semibold text-[--text-color] text-left capitalize">
                      {method.replace("_", " ")}
                    </p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2 ">
                      <FormInputText
                        inputLable={`Minimum Amount`}
                        inputname={`${method}_minimum_amount`}
                        inputplaceholder={`Minimum Amount`}
                        register={register}
                        errors={errors}
                        mandatory
                      />{" "}
                      <FormInputText
                        inputLable={`maximum Amount`}
                        inputname={`${method}_maximum_amount`}
                        inputplaceholder={`maximum Amount`}
                        register={register}
                        errors={errors}
                        mandatory
                      />{" "}
                      <FormInputText
                        inputLable={`charge Amount`}
                        inputname={`${method}_Charge`}
                        inputplaceholder={`charge Amount`}
                        register={register}
                        errors={errors}
                        mandatory
                      />
                      <FormInputSelect
                        options={ChargeRateTypeOption}
                        name={`${method}_charge_type`}
                        selectLabel="charge type"
                        setSelectSearchValue={""}
                        setValue={setValue}
                        control={control}
                        errors={errors}
                        mandatory
                      />
                      <FormInputSelect
                        name={`${method}_hsn_sac`}
                        selectLabel="hsn"
                        setSelectSearchValue={""}
                        options={hsnoption}
                        control={control}
                        errors={errors}
                        mandatory={true}
                      />
                    </div>
                  </div>
                </React.Fragment>
              ) : null;
            })}
          </div>
        </div>
      </form>
    </Maincontent>
  );
};

export default BankAddPage;
// "use client";
// import React, { useState } from "react";
// import { useForm, SubmitHandler } from "react-hook-form";
// import * as yup from "yup";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { Button } from "@/component/Buttons/Button";
// import FormInputText from "@/component/forminputs/FormInputText";
// import FormInputSelect from "@/component/forminputs/FormInputSelect";
// import { SubmitCancelButton } from "@/component/Buttons/SubmitCancelButton";
// import { handleBankListAdd } from "@/apiSection/master/FundRequestApis";
// import { Globalcontext } from "@/global/GlobalContext";
// import toast from "react-hot-toast";
// import { useRouter } from "next/navigation";
// import Maincontent from "@/app/maincontent";
// import Breadcurm from "@/component/Breadcurm";
// import Image from "next/image";
// import VerifyImg from "../../../../../../../public/image/verify.svg";
// import { BsCash } from "react-icons/bs";
// import { PiHandDeposit } from "react-icons/pi";
// import { AiOutlineBank } from "react-icons/ai";

// const bankAddSchema = yup.object().shape({
//   // Base fields
//   bank_name: yup.string().required("Bank Name is required"),
//   ifsc_code: yup.string().required("IFSC is required"),
//   branch_name: yup.string().required("Branch Name is required"),
//   account_type: yup.string().required("Account Type is required"),
//   account_number: yup.string().required("Account Number is required"),

//   // Deposit method toggles
//   counter_deposit: yup.boolean(),
//   cdm_deposit: yup.boolean(),
//   online_transaction: yup.boolean(),

//   // Nested charges with corrected path references
//   charges: yup.object().shape({
//     counter_deposit: yup.object().when("../counter_deposit", {
//       is: true,
//       then: (schema) =>
//         schema.shape({
//           minimum_amount: yup.string().required("Minimum Amount required"),
//           maximum_amount: yup.string().required("Maximum Amount required"),
//           Charge: yup.string().required("Charge required"),
//           charge_type: yup.string().required("Charge Type required"),
//         }),
//     }),

//     cdm_deposit: yup.object().when("../cdm_deposit", {
//       is: true,
//       then: (schema) =>
//         schema.shape({
//           minimum_amount: yup.string().required("Minimum Amount required"),
//           maximum_amount: yup.string().required("Maximum Amount required"),
//           Charge: yup.string().required("Charge required"),
//           charge_type: yup.string().required("Charge Type required"),
//         }),
//     }),
//     online_transaction: yup.object().when("../online_transaction", {
//       is: true,
//       then: (schema) =>
//         schema.shape({
//           minimum_amount: yup.string().required("Minimum Amount required"),
//           maximum_amount: yup.string().required("Maximum Amount required"),
//           Charge: yup.string().required("Charge required"),
//           charge_type: yup.string().required("Charge Type required"),
//         }),
//     }),
//   }),
// });

// type Inputs = yup.InferType<typeof bankAddSchema>;

// const ChargeRateTypeOption = [
//   { value: "is_flat", label: "Fixed" },
//   { value: "is_percent", label: "Percentage" },
// ];

// interface DepositOptionProps {
//   name: string;
//   isSelected: boolean;
//   icon: JSX.Element;
//   label: string;
//   onClick: () => void;
// }

// const VerifyButton = ({ isSelected }: { isSelected: boolean }) => {
//   return (
//     <Image
//       src={VerifyImg}
//       alt="verify"
//       width={17}
//       height={17}
//       className={`${isSelected ? "block" : "hidden"} absolute left-1 top-1`}
//     />
//   );
// };

// const DepositOption: React.FC<DepositOptionProps> = ({
//   name,
//   isSelected,
//   icon,
//   label,
//   onClick,
// }) => {
//   return (
//     <div
//       onClick={onClick}
//       className="flex justify-center items-center flex-col border rounded-md p-2 w-[100px] hover:border-[--darkBlue] relative h-[90px]"
//     >
//       <VerifyButton isSelected={isSelected} />
//       <div className="size-[40px]">{icon}</div>
//       <p className="text-xs text-center">{label}</p>
//     </div>
//   );
// };

// const BankAddPage: React.FC = () => {
//   const router = useRouter();
//   const { setReload } = Globalcontext();

//   // Selected deposit methods
//   const [SelectedMethod, setSelectedMethod]: any = useState({
//     counter_deposit: false,
//     cdm_deposit: false,
//     online_transaction: false,
//   });

//   // Dynamic charge values
//   const [charges, setCharges] = useState({
//     counter_deposit: {
//       minimum_amount: "",
//       maximum_amount: "",
//       Charge: "",
//       charge_type: "",
//     },
//     cdm_deposit: {
//       minimum_amount: "",
//       maximum_amount: "",
//       Charge: "",
//       charge_type: "",
//     },
//     online_transaction: {
//       minimum_amount: "",
//       maximum_amount: "",
//       Charge: "",
//       charge_type: "",
//     },
//   });

//   const {
//     register,
//     handleSubmit,
//     reset,
//     setValue,
//     control,
//     formState: { errors, isSubmitting },
//   } = useForm<Inputs>({
//     mode: "all",
//     resolver: yupResolver(bankAddSchema),
//   });
//   const toggleMethod = (method: keyof typeof SelectedMethod) => {
//     setSelectedMethod((prev: any) => ({
//       ...prev,
//       [method]: !prev[method],
//     }));
//   };

//   const handleSubmission: SubmitHandler<Inputs> = async (data) => {
//     const formData = new FormData();
//     formData.append("bank_name", data.bank_name);
//     formData.append("ifsc_code", data.ifsc_code);
//     formData.append("branch_name", data.branch_name);
//     formData.append("account_type", data.account_type);
//     formData.append("account_number", data.account_number);
//     formData.append("deposite_category", JSON.stringify(SelectedMethod));

//     // Append charges directly
//     formData.append("cdm_charges", JSON.stringify(charges.cdm_deposit));
//     formData.append("counter_charges", JSON.stringify(charges.counter_deposit));
//     formData.append(
//       "online_charges",
//       JSON.stringify(charges.online_transaction)
//     );

//     const response = await handleBankListAdd(
//       formData,
//       "control_panel/admin/banks/bank-details/"
//     );

//     if (response?.status === "success") {
//       toast.success(response.message);
//       reset();
//       setReload(response);
//       setSelectedMethod({
//         counter_deposit: false,
//         cdm_deposit: false,
//         online_transaction: false,
//       });
//       setCharges({
//         counter_deposit: {
//           minimum_amount: "",
//           maximum_amount: "",
//           Charge: "",
//           charge_type: "",
//         },
//         cdm_deposit: {
//           minimum_amount: "",
//           maximum_amount: "",
//           Charge: "",
//           charge_type: "",
//         },
//         online_transaction: {
//           minimum_amount: "",
//           maximum_amount: "",
//           Charge: "",
//           charge_type: "",
//         },
//       });
//     } else {
//       toast.error(response?.msg);
//     }
//   };

//   return (
//     <Maincontent>
//       <form onSubmit={handleSubmit(handleSubmission)} className="h-full">
//         <Breadcurm
//           title="Banks"
//           mainlink="documents / "
//           thirdlink="banks LIST "
//           clearbtn="cancel"
//           handleClear={() => router.push(`/deposites/banks`)}
//           submitbtn="sumbit"
//         />

//         <div className="p-4 bg-[--white] h-full">
//           <div>
//             <h1
//               className={`text-font14 font-normal text-[--text-color] text-left capitalize relative after:absolute after:text-red-500 mb-2`}
//             >
//               Select Deposit Category
//             </h1>
//             <div className="flex justify-start items-center gap-5 mb-3">
//               <DepositOption
//                 name="counter"
//                 isSelected={SelectedMethod.counter_deposit}
//                 icon={<BsCash className="text-[--darkBlue] size-full" />}
//                 label="Counter Deposit"
//                 onClick={() => toggleMethod("counter_deposit")}
//               />
//               <DepositOption
//                 name="cdm"
//                 isSelected={SelectedMethod.cdm_deposit}
//                 icon={<PiHandDeposit className="text-[--darkBlue] size-full" />}
//                 label="CDM Deposit"
//                 onClick={() => toggleMethod("cdm_deposit")}
//               />
//               <DepositOption
//                 name="online"
//                 isSelected={SelectedMethod.online_transaction}
//                 icon={<AiOutlineBank className="text-[--darkBlue] size-full" />}
//                 label="Online Transfer"
//                 onClick={() => toggleMethod("online_transaction")}
//               />
//             </div>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2">
//             <FormInputText
//               inputLable="Bank Name"
//               inputname="bank_name"
//               inputplaceholder="Bank Name"
//               register={register}
//               errors={errors}
//               mandatory
//             />
//             <FormInputText
//               inputLable="IFSC Code"
//               inputname="ifsc_code"
//               inputplaceholder="IFSC Code"
//               register={register}
//               errors={errors}
//               mandatory
//             />
//             <FormInputText
//               inputLable="Branch Name"
//               inputname="branch_name"
//               inputplaceholder="Branch Name"
//               register={register}
//               errors={errors}
//               mandatory
//             />
//             <FormInputText
//               inputLable="Account Type"
//               inputname="account_type"
//               inputplaceholder="Account Type"
//               register={register}
//               errors={errors}
//               mandatory
//             />
//             <FormInputText
//               inputLable="Account Number"
//               inputname="account_number"
//               inputplaceholder="Account Number"
//               register={register}
//               errors={errors}
//               mandatory={true}
//             />

//             {Object.keys(SelectedMethod).map((method) =>
//               SelectedMethod[method] ? (
//                 <>
//                   {/* <FormInputText
//                     key={method}
//                     inputLable={`Charge`}
//                     inputname={`${method}_Charge`}
//                     register={register}
//                     errors={errors}
//                   /> */}
//                   <React.Fragment key={method}>
//                     <div className="col-span-full">
//                       <p className="text-font16 font-semibold text-[--text-color] text-left capitalize">
//                         {method.replace("_", " ")}
//                       </p>
//                       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2 ">
//                         <FormInputText
//                           inputLable={`${method} Minimum Amount`}
//                           inputname={`${method}_minimum_amount`}
//                           inputplaceholder={`${method} Minimum Amount`}
//                           register={register}
//                           errors={errors}
//                           mandatory
//                         />{" "}
//                         <FormInputText
//                           inputLable={`${method} maximum Amount`}
//                           inputname={`${method}_maximum_amount`}
//                           inputplaceholder={`${method} maximum Amount`}
//                           register={register}
//                           errors={errors}
//                           mandatory
//                         />{" "}
//                         <FormInputText
//                           inputLable={`${method} charge Amount`}
//                           inputname={`${method}_Charge`}
//                           inputplaceholder={`${method} charge Amount`}
//                           register={register}
//                           errors={errors}
//                           mandatory
//                         />
//                         <FormInputSelect
//                           options={ChargeRateTypeOption}
//                           name={`${method}_charge_type`}
//                           selectLabel="charge type"
//                           setSelectSearchValue={""}
//                           setValue={setValue}
//                           control={control}
//                           errors={errors}
//                           mandatory
//                         />
//                       </div>
//                     </div>
//                   </React.Fragment>
//                 </>
//               ) : null
//             )}
//           </div>
//         </div>
//       </form>
//     </Maincontent>
//   );
// };

// export default BankAddPage;

// ===================================== do not remove this code ==========================================
// "use client";
// import { Button } from "@/component/Buttons/Button";
// import Model from "@/component/Model";
// import { Globalcontext } from "@/global/GlobalContext";
// import React, { useEffect, useState } from "react";
// import toast from "react-hot-toast";
// import { SubmitHandler, useForm } from "react-hook-form";
// import * as yup from "yup";
// import { yupResolver } from "@hookform/resolvers/yup";
// import FormInputText from "@/component/forminputs/FormInputText";
// import { BsCash } from "react-icons/bs";
// import { PiHandDeposit } from "react-icons/pi";
// import { AiOutlineBank } from "react-icons/ai";
// import Image from "next/image";
// import VerifyImg from "../../../../../../../public/image/verify.svg";
// import { SubmitCancelButton } from "@/component/Buttons/SubmitCancelButton";
// import {
//   handleBankListAdd,
//   handleBankListUpdate,
//   handleVerifyBankModel,
// } from "@/apiSection/master/FundRequestApis";
// import FormInputSelect from "@/component/forminputs/FormInputSelect";
// import Maincontent from "@/app/maincontent";
// import Breadcurm from "@/component/Breadcurm";
// import { useRouter } from "next/navigation";

// export const bankAddSchema = yup.object().shape({
//   bank_name: yup.string().required("Bank Name is required"),
//   ifsc_code: yup.string().required("IFSC is required"),
//   branch_name: yup.string().required("bank name is required"),
//   account_type: yup.string().required("account type is required"),
//   account_number: yup.string().required("account number is required"),
//   charge_type: yup.string().required("charge type is required"),
//   Charge: yup.string().required("Charge is required"),
//   minimum_amount: yup.string().notRequired(),
//   maximum_amount: yup.string().notRequired(),
// });

// type Inputs = yup.InferType<typeof bankAddSchema>;

// const ChargeRateTypeOption = [
//   { value: "is_flat", label: "Fixed" },
//   { value: "is_percent", label: "Percentage" },
// ];

// interface BankAddPageProps {
//   model: boolean;
//   setModel: React.Dispatch<React.SetStateAction<boolean>>;
//   BankItem: Record<string, any>;
//   BankId: number;
//   setBankId: React.Dispatch<React.SetStateAction<number | null>>;
// }

// const VerifyButton = ({ isSelected }: { isSelected: boolean }) => {
//   return (
//     <Image
//       src={VerifyImg}
//       alt="verify"
//       width={17}
//       height={17}
//       className={`${isSelected ? "block" : "hidden"} absolute left-1 top-1`}
//     />
//   );
// };
// interface DepositOptionProps {
//   name: string;
//   isSelected: boolean;
//   icon: JSX.Element;
//   label: string;
//   onClick: () => void;
// }

// const DepositOption: React.FC<DepositOptionProps> = ({
//   name,
//   isSelected,
//   icon,
//   label,
//   onClick,
// }) => {
//   return (
//     <div
//       onClick={onClick}
//       className="flex justify-center items-center flex-col border rounded-md p-2 w-[100px] hover:border-[--darkBlue] relative h-[90px]"
//     >
//       <VerifyButton isSelected={isSelected} />
//       <div className="size-[40px]">{icon}</div>
//       <p className="text-xs text-center">{label}</p>
//     </div>
//   );
// };

// const BankAddPage: React.FC<BankAddPageProps> = ({
//   model,
//   setModel,
//   BankItem,
//   BankId,
//   setBankId,
// }) => {
//   const router = useRouter();
//   const { setReload } = Globalcontext();
//   const [verifyBank, setVerifyBank] = useState(false);
//   const [SelectedMethod, setSelectedMethod] = useState({
//     counter_deposit: false,
//     cdm_deposit: false,
//     online_transaction: false,
//   });
//   const {
//     setValue,
//     register,
//     handleSubmit,
//     reset,
//     watch,
//     control,
//     formState: { errors, isSubmitting },
//   } = useForm<Inputs>({
//     mode: "all",
//     resolver: yupResolver(bankAddSchema),
//   });
//   const { ifsc_code, account_number } = watch();
//   const toggleMethod = (method: keyof typeof SelectedMethod) => {
//     setSelectedMethod((prev) => ({
//       ...prev,
//       [method]: !prev[method],
//     }));
//   };

//   // Function to handle both create and update submission
//   const handleSubmission: SubmitHandler<Inputs> = async (data: any) => {
//     const formdata = new FormData();
//     formdata.append("bank_name", data.bank_name);
//     formdata.append("ifsc_code", data.ifsc_code);
//     formdata.append("branch_name", data.branch_name);
//     formdata.append("account_type", data.account_type);
//     formdata.append("account_number", data.account_number);
//     formdata.append("minimum", data.minimum_amount);
//     formdata.append("maximum", data.maximum_amount);
//     formdata.append("charge", data.Charge);
//     formdata.append("charge_type", data.charge_type);
//     formdata.append("deposite_category", JSON.stringify(SelectedMethod));
//     if (BankId > 0) {
//       formdata.append("bank_details_id", BankId.toString());
//     }

//     const response =
//       BankId > 0
//         ? await handleBankListUpdate(
//             formdata,
//             "control_panel/admin/banks/bank-details/"
//           )
//         : await handleBankListAdd(
//             formdata,
//             "control_panel/admin/banks/bank-details/"
//           );

//     if (response?.status === "success") {
//       toast.success(response.message);
//       reset();
//       setModel(false);
//       setReload(response);
//       setSelectedMethod({
//         counter_deposit: false,
//         cdm_deposit: false,
//         online_transaction: false,
//       });
//     } else {
//       toast.error(response?.msg);
//     }
//   };

//   // Close modal and reset the form
//   const handleClose = () => {
//     reset();
//     setModel(false);
//     setBankId(null);
//     setSelectedMethod({
//       counter_deposit: false,
//       cdm_deposit: false,
//       online_transaction: false,
//     });
//   };
//   const handleVerifyBank = async () => {
//     const formdata = new FormData();
//     formdata.append("ifsc_code", ifsc_code);
//     formdata.append("account_number", account_number);

//     const response = await handleVerifyBankModel(
//       formdata,
//       "control_panel/admin/banks/verify-bank-details/"
//     );

//     if (response?.resData?.data?.model?.status === "SUCCESS") {
//       setVerifyBank(true);
//       toast.success(response?.msg);
//     } else {
//       toast.error(response?.msg);
//     }
//   };

//   useEffect(() => {
//     if (BankId > 0) {
//       setValue("bank_name", BankItem.bank_name);
//       setValue("ifsc_code", BankItem.ifsc_code);
//       setValue("branch_name", BankItem.branch_name);
//       setValue("account_type", BankItem.account_type);
//       setValue("account_number", BankItem.account_number);
//       setSelectedMethod(BankItem.deposite_category);
//     } else {
//       setSelectedMethod({
//         counter_deposit: false,
//         cdm_deposit: false,
//         online_transaction: false,
//       });
//     }
//   }, [BankItem, BankId]);

//   return (
//     <>
//       <Maincontent>
//         <form onSubmit={handleSubmit(handleSubmission)} className="h-full">
//           <Breadcurm
//             title="Banks"
//             mainlink="documents / "
//             thirdlink="banks LIST "
//             clearbtn="cancel"
//             handleTabClick={() =>
//               router.push(`/deposites/banks/bankform/${BankId}`)
//             }
//             submitbtn="sumbit"
//           />

//           <div className="p-4 bg-[--white] h-full">
//             <div>
//               <h1
//                 className={`text-font14 font-normal text-[--text-color] text-left capitalize  relative after:absolute after:text-red-500 mb-2`}
//               >
//                 Select Deposit Category
//               </h1>{" "}
//               <div className="flex justify-start items-center gap-5 mb-3">
//                 <DepositOption
//                   name="counter"
//                   isSelected={SelectedMethod.counter_deposit}
//                   icon={<BsCash className="text-[--darkBlue] size-full" />}
//                   label="Counter Deposit"
//                   onClick={() => toggleMethod("counter_deposit")}
//                 />
//                 <DepositOption
//                   name="cdm"
//                   isSelected={SelectedMethod.cdm_deposit}
//                   icon={
//                     <PiHandDeposit className="text-[--darkBlue] size-full" />
//                   }
//                   label="CDM Deposit"
//                   onClick={() => toggleMethod("cdm_deposit")}
//                 />
//                 <DepositOption
//                   name="online"
//                   isSelected={SelectedMethod.online_transaction}
//                   icon={
//                     <AiOutlineBank className="text-[--darkBlue] size-full" />
//                   }
//                   label="Online Transfer"
//                   onClick={() => toggleMethod("online_transaction")}
//                 />
//               </div>
//             </div>
//             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2">
//               <FormInputText
//                 inputLable="Bank Name"
//                 inputname="bank_name"
//                 inputplaceholder="Bank Name"
//                 register={register}
//                 errors={errors}
//                 mandatory={true}
//               />
//               <FormInputText
//                 inputLable="IFSC Code"
//                 inputname="ifsc_code"
//                 inputplaceholder="IFSC Code"
//                 register={register}
//                 errors={errors}
//                 mandatory={true}
//               />
//               <FormInputText
//                 inputLable="Branch Name"
//                 inputname="branch_name"
//                 inputplaceholder="Branch Name"
//                 register={register}
//                 errors={errors}
//                 mandatory={true}
//               />
//               <FormInputText
//                 inputLable="Account Type"
//                 inputname="account_type"
//                 inputplaceholder="Account Type"
//                 register={register}
//                 errors={errors}
//                 mandatory={true}
//               />
//               <FormInputText
//                 inputLable="Account Number"
//                 inputname="account_number"
//                 inputplaceholder="Account Number"
//                 register={register}
//                 errors={errors}
//                 mandatory={true}
//               />
//               <FormInputText
//                 inputLable="minimum amount"
//                 inputname="minimum_amount"
//                 inputplaceholder="minimum amount"
//                 register={register}
//                 errors={errors}
//                 mandatory={false}
//               />
//               <FormInputText
//                 inputLable="maximum amount"
//                 inputname="maximum_amount"
//                 inputplaceholder="maximum amount"
//                 register={register}
//                 errors={errors}
//                 mandatory={false}
//               />
//               <FormInputText
//                 inputLable="Charge"
//                 inputname="Charge"
//                 inputplaceholder="Charge"
//                 register={register}
//                 errors={errors}
//                 mandatory={true}
//               />
//               <FormInputSelect
//                 options={ChargeRateTypeOption}
//                 name="charge_type"
//                 selectLabel="charge type"
//                 setValue={setValue}
//                 setSelectSearchValue={""}
//                 control={control}
//                 errors={errors}
//                 mandatory={true}
//               />
//             </div>

//             {/* {!verifyBank && (
//             <button
//               type="button"
//               className="button w-full mb-2"
//               onClick={handleVerifyBank}
//             >
//               verify Bank
//             </button>
//           )} */}
//             {/* {verifyBank && ( */}
//             {/* <div className="flex justify-between items-center gap-x-3">
//               <SubmitCancelButton
//                 handleClose={handleClose}
//                 isSubmitting={isSubmitting}
//               />
//             </div> */}
//             {/* )} */}
//           </div>
//         </form>
//       </Maincontent>
//     </>
//   );
// };

// export default BankAddPage;
