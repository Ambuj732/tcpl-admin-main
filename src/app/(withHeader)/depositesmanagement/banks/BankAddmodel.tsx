import { Button } from "@/component/Buttons/Button";
import Model from "@/component/Model";
import { Globalcontext } from "@/global/GlobalContext";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputText from "@/component/forminputs/FormInputText";
import { BsCash } from "react-icons/bs";
import { PiHandDeposit } from "react-icons/pi";
import { AiOutlineBank } from "react-icons/ai";
import Image from "next/image";
import VerifyImg from "../../../../../public/image/verify.svg";
import { SubmitCancelButton } from "@/component/Buttons/SubmitCancelButton";
import {
  handleBankListAdd,
  handleBankListUpdate,
  handleVerifyBankModel,
} from "@/apiSection/master/FundRequestApis";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import EscapeKey from "@/component/Buttons/EscapeKey";

export const bankAddSchema = yup.object().shape({
  bank_name: yup.string().required("Bank Name is required"),
  ifsc_code: yup.string().required("IFSC is required"),
  branch_name: yup.string().required("bank name is required"),
  account_type: yup.string().required("account type is required"),
  account_number: yup.string().required("account number is required"),
  charge_type: yup.string().required("charge type is required"),
  Charge: yup.string().required("Charge is required"),
  minimum_amount: yup.string().notRequired(),
  maximum_amount: yup.string().notRequired(),
});

type Inputs = yup.InferType<typeof bankAddSchema>;

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
];

interface BankAddModelProps {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  BankItem: Record<string, any>;
  BankId: number;
  setBankId: React.Dispatch<React.SetStateAction<number | null>>;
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
interface DepositOptionProps {
  name: string;
  isSelected: boolean;
  icon: JSX.Element;
  label: string;
  onClick: () => void;
}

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

const BankAddmodel: React.FC<BankAddModelProps> = ({
  model,
  setModel,
  BankItem,
  BankId,
  setBankId,
}) => {
  const { setReload } = Globalcontext();
  const [verifyBank, setVerifyBank] = useState(false);
  const [SelectedMethod, setSelectedMethod] = useState({
    counter_deposit: false,
    cdm_deposit: false,
    online_transaction: false,
  });
  const {
    setValue,
    register,
    handleSubmit,
    reset,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(bankAddSchema),
  });
  const { ifsc_code, account_number } = watch();
  const toggleMethod = (method: keyof typeof SelectedMethod) => {
    setSelectedMethod((prev) => ({
      ...prev,
      [method]: !prev[method],
    }));
  };

  // Function to handle both create and update submission
  const handleSubmission: SubmitHandler<Inputs> = async (data: any) => {
    const formdata = new FormData();
    formdata.append("bank_name", data.bank_name);
    formdata.append("ifsc_code", data.ifsc_code);
    formdata.append("branch_name", data.branch_name);
    formdata.append("account_type", data.account_type);
    formdata.append("account_number", data.account_number);
    formdata.append("minimum", data.minimum_amount);
    formdata.append("maximum", data.maximum_amount);
    formdata.append("charge", data.Charge);
    formdata.append("charge_type", data.charge_type);
    formdata.append("deposite_category", JSON.stringify(SelectedMethod));
    if (BankId > 0) {
      formdata.append("bank_details_id", BankId.toString());
    }

    const response =
      BankId > 0
        ? await handleBankListUpdate(
            formdata,
            "control_panel/admin/banks/bank-details/"
          )
        : await handleBankListAdd(
            formdata,
            "control_panel/admin/banks/bank-details/"
          );

    if (response?.status === "success") {
      toast.success(response.message);
      reset();
      setModel(false);
      setReload(response);
      setSelectedMethod({
        counter_deposit: false,
        cdm_deposit: false,
        online_transaction: false,
      });
    } else {
      toast.error(response?.msg);
    }
  };

  // Close modal and reset the form
  const handleClose = () => {
    reset();
    setModel(false);
    setBankId(null);
    setSelectedMethod({
      counter_deposit: false,
      cdm_deposit: false,
      online_transaction: false,
    });
  };
  const handleVerifyBank = async () => {
    const formdata = new FormData();
    formdata.append("ifsc_code", ifsc_code);
    formdata.append("account_number", account_number);

    const response = await handleVerifyBankModel(
      formdata,
      "control_panel/admin/banks/verify-bank-details/"
    );

    if (response?.resData?.data?.model?.status === "SUCCESS") {
      setVerifyBank(true);
      toast.success(response?.msg);
    } else {
      toast.error(response?.msg);
    }
  };

  useEffect(() => {
    if (BankId > 0) {
      setValue("bank_name", BankItem.bank_name);
      setValue("ifsc_code", BankItem.ifsc_code);
      setValue("branch_name", BankItem.branch_name);
      setValue("account_type", BankItem.account_type);
      setValue("account_number", BankItem.account_number);
      setSelectedMethod(BankItem.deposite_category);
    } else {
      setSelectedMethod({
        counter_deposit: false,
        cdm_deposit: false,
        online_transaction: false,
      });
    }
  }, [BankItem, BankId]);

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
    <Model
      modeltitle={`${BankId > 0 ? "Update Bank Details " : "Add Bank Details"}`}
      model={model}
      handleClose={handleClose}
      className="md:!max-w-[600px]"
    >
      <form onSubmit={handleSubmit(handleSubmission)}>
        <div className="p-4">
          <div>
            <h1
              className={`text-font14 font-normal text-[--text-color] text-left capitalize  relative after:absolute after:text-red-500 mb-2`}
            >
              Select Deposit Category
            </h1>{" "}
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
          <div className="grid md:grid-cols-2 gap-2">
            <FormInputText
              inputLable="Bank Name"
              inputname="bank_name"
              inputplaceholder="Bank Name"
              register={register}
              errors={errors}
              mandatory={true}
            />
            <FormInputText
              inputLable="IFSC Code"
              inputname="ifsc_code"
              inputplaceholder="IFSC Code"
              register={register}
              errors={errors}
              mandatory={true}
            />
            <FormInputText
              inputLable="Branch Name"
              inputname="branch_name"
              inputplaceholder="Branch Name"
              register={register}
              errors={errors}
              mandatory={true}
            />
            <FormInputText
              inputLable="Account Type"
              inputname="account_type"
              inputplaceholder="Account Type"
              register={register}
              errors={errors}
              mandatory={true}
            />
            <FormInputText
              inputLable="Account Number"
              inputname="account_number"
              inputplaceholder="Account Number"
              register={register}
              errors={errors}
              mandatory={true}
            />
            <FormInputText
              inputLable="minimum amount"
              inputname="minimum_amount"
              inputplaceholder="minimum amount"
              register={register}
              errors={errors}
              mandatory={false}
            />
            <FormInputText
              inputLable="maximum amount"
              inputname="maximum_amount"
              inputplaceholder="maximum amount"
              register={register}
              errors={errors}
              mandatory={false}
            />
            <FormInputText
              inputLable="Charge"
              inputname="Charge"
              inputplaceholder="Charge"
              register={register}
              errors={errors}
              mandatory={true}
            />
            <FormInputSelect
              options={ChargeRateTypeOption}
              name="charge_type"
              selectLabel="charge type"
              setValue={setValue}
              setSelectSearchValue={""}
              control={control}
              errors={errors}
              mandatory={true}
            />
          </div>

          {/* {!verifyBank && (
            <button
              type="button"
              className="button w-full mb-2"
              onClick={handleVerifyBank}
            >
              verify Bank
            </button>
          )} */}
          {/* {verifyBank && ( */}
          <div className="flex justify-between items-center gap-x-3">
            <SubmitCancelButton
              handleClose={handleClose}
              isSubmitting={isSubmitting}
            />
          </div>
          {/* )} */}
        </div>
      </form>
    </Model>
  );
};

export default BankAddmodel;
