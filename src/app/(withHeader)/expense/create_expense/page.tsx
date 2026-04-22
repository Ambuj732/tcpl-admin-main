"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import React, { useEffect, useState } from "react";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import FormInputText from "@/component/forminputs/FormInputText";
import FrominputDate from "@/component/forminputs/ForminputDate";
import { SubmitHandler, useForm, useWatch } from "react-hook-form";
import { expenseSchema } from "@/component/validation/schema/expenseSchema";
import FormTextEditor from "@/component/forminputs/FormTextEditor";
import FormInputFile from "@/component/forminputs/FormInputFile";
import { handleExpenseAdd } from "@/apiSection/expense/expenseApis";
import toast from "react-hot-toast";
import { Globalcontext } from "@/global/GlobalContext";
import { useRouter } from "next/navigation";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import dayjs from "dayjs";

type Inputs = yup.InferType<typeof expenseSchema>;

const expenseTypeOption = [
  { label: "Taxed", value: "taxed" },
  { label: "non-taxed", value: "non-taxed" },
];

const paymentTypeOption = [
  { label: "Cash", value: "cash" },
  { label: "Bank Transfer", value: "bank transfer" },
  { label: "Credit Card", value: "credit card" },
  { label: "online", value: "online" },
  { label: "other", value: "other" },
];
function Page() {
  // const [value, setValue] = useState(new Date());
  const [expenseID, setExpenseID] = useState("");
  const [paymentID, setPaymentID] = useState("");
  const { setReload } = Globalcontext();
  const router = useRouter();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    getValues,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(expenseSchema),
  });

  const [expense_type, expense_payment_type] = useWatch({
    control,
    name: ["expense_type", "expense_payment_type"],
  });

  useEffect(() => {
    if (expense_payment_type !== "cash" && expense_payment_type !== "other") {
      setValue("paymenttype", true);
    } else {
      setValue("paymenttype", false);
    }
  }, [expense_payment_type]);

  useEffect(() => {
    if (expense_type === "taxed") {
      setExpenseID("taxed");
    } else {
      setExpenseID("non-taxed");
    }
  }, [expense_type]);

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const formData = new FormData();
    formData.append("expense_date", `${data.expense_date}`);
    formData.append("expense_amount", `${data.expense_amount}`);
    formData.append("expense_payment_type", `${data.expense_payment_type}`);
    formData.append(
      "expense_transaction_receipt_no",
      `${data.expense_transaction_receipt_no}`
    );
    formData.append("expense_type", `${expenseID}`);
    if (expenseID !== "non-taxed") {
      formData.append("gst_no", `${data.gst_no}`);
      formData.append("firm_name", `${data.firm_name}`);
      formData.append("expense_tax_amount", `${data.expense_tax_amount}`);
      formData.append("expense_tax_rate", `${data.expense_tax_rate}`);
    }
    formData.append("expense_description", data.expense_description);
    if (data.expense_attachment) {
      formData.append("expense_attachment", data.expense_attachment[0]);
    }

    const response = await handleExpenseAdd(formData, "control_panel/expense/");
 

    if (response?.st === true) {
    toast.success("Expense Created Successfully");
    reset();
    setReload(response);
    router.push("/expense");
    } else if (response?.st === "fail") {
      toast.error(response?.msg);
    } else {
      toast.error("couldn't create expense.");
    }
  };

  const formattedDate = dayjs(new Date()).format("YYYY-MM-DD");
  setValue("expense_date", formattedDate);
  // setValue("expense_date", expensedata?.data?.results[0]?.expense_date);

  return (
    <Maincontent>
      <form onSubmit={handleSubmit(onSubmit)} className="h-full">
        <Breadcurm
          title="Add expense"
          mainlink="expense /"
          thirdlink="create expense"
          submitbtn="Submit"
          backurl="/expense"
          backbtn="cancel"
          isSubmitting={isSubmitting}
        />
        <div className=" py-4 w-full overflow-auto h-full pb-[50px] horizontal-scroll ">
          <div className="px-4 mb-3">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4">
              <FrominputDate
                dateLabel="Date"
                dateName="expense_date"
                dateplaceholder="please select date"
                control={control}
                errors={errors}
                mandatory={true}
                maxdate={new Date()}
              />
              <FormInputNumber
                inputLable="amount"
                inputname="expense_amount"
                inputplaceholder="enter amount"
                register={register}
                errors={errors}
                mandatory={true}
              />
              <FormInputSelect
                selectLabel="payment method"
                options={paymentTypeOption}
                name="expense_payment_type"
                setSelectSearchValue={""}
                control={control}
                errors={errors}
                mandatory={true}
              />
              <FormInputNumber
                inputLable="Transaction receipt no."
                inputname="expense_transaction_receipt_no"
                inputplaceholder="enter Transaction receipt no."
                register={register}
                errors={errors}
                mandatory={true}
              />{" "}
              <FormInputSelect
                selectLabel="Expense Type"
                options={expenseTypeOption}
                name="expense_type"
                setSelectSearchValue={""}
                control={control}
                errors={errors}
                mandatory={true}
              />
            </div>
            {expenseID === "taxed" && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4">
                <FormInputNumber
                  inputLable="tax rate"
                  inputname="expense_tax_rate"
                  inputplaceholder="enter tax rate"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />{" "}
                <FormInputNumber
                  inputLable="tax amount"
                  inputname="expense_tax_amount"
                  inputplaceholder="enter tax amount"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />{" "}
                <FormInputText
                  inputLable="firm name"
                  inputname="firm_name"
                  inputplaceholder="enter firm name"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />{" "}
                <FormInputText
                  inputLable="gST no"
                  inputname="gst_no"
                  inputplaceholder="enter gST no"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />
              </div>
            )}

            <FormTextEditor
              style="w-full h-auto"
              errors={errors}
              editorLabel="Description"
              editorName="expense_description"
              control={control}
              mandatory={true}
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4">
              <FormInputFile
                imageLabel="Product images"
                register={register}
                errors={errors}
                imageName="expense_attachment"
                multiple={true}
                mandatory={true}
              />
            </div>
          </div>
        </div>
      </form>
    </Maincontent>
  );
}

export default Page;
