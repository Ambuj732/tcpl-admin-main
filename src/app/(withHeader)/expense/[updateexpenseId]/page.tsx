"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import React, { useEffect, useState } from "react";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import FormInputText from "@/component/forminputs/FormInputText";
import FrominputDate from "@/component/forminputs/ForminputDate";
import dayjs from "dayjs";
import { SubmitHandler, useForm } from "react-hook-form";
import { expenseSchema } from "@/component/validation/schema/expenseSchema";
import FormTextEditor from "@/component/forminputs/FormTextEditor";
import FormInputFile from "@/component/forminputs/FormInputFile";
import { handleExpenseUpdate } from "@/apiSection/expense/expenseApis";
import toast from "react-hot-toast";
import { Globalcontext } from "@/global/GlobalContext";
import { useParams, useRouter } from "next/navigation";
import useGetData from "@/lib/hooks/useGetData";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormInputSelect from "@/component/forminputs/FormInputSelect";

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
function UpdateExpense() {
  // const [value, setValue] = useState(new Date());
  const [expenseID, setExpenseID] = useState("");
  const [paymentID, setPaymentID] = useState("");
  const { setReload } = Globalcontext();
  const router = useRouter();
  const params = useParams();

  const { data: expensedata }: any = useGetData({
    url: "control_panel/expense/",
    payload: {
      page_size: 1,
      page_number: 1,
      expense_id: params.updateexpenseId,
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
    resolver: yupResolver(expenseSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const formData = new FormData();
    formData.append("expense_id", `${params.updateexpenseId}`);
    formData.append("expense_date", `${data.expense_date}`);
    formData.append("expense_amount", `${data.expense_amount}`);
    formData.append("expense_payment_type", `${paymentID}`);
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

    const response = await handleExpenseUpdate(
      formData,
      "control_panel/expense/"
    );

    if (response?.st === true) {
      toast.success("Expense Updated Successfully");
      reset();
      setReload(response);
      router.push("/expense");
    } else if (response?.st === "fail") {
      toast.error(response?.msg);
    } else {
      toast.error("couldn't update expense.");
    }
  };

  useEffect(() => {
    if (expensedata) {
      const formattedDate = dayjs(
        expensedata?.data?.results[0]?.expense_date
      ).format("YYYY-MM-DD");
      setValue("expense_date", formattedDate);
      // setValue("expense_date", expensedata?.data?.results[0]?.expense_date);
      setValue("expense_amount", expensedata?.data?.results[0]?.expense_amount);
      setValue(
        "expense_payment_type",
        expensedata?.data?.results[0]?.expense_payment_type
      );
      setValue(
        "expense_description",
        expensedata?.data?.results[0]?.expense_description
      );
      setValue(
        "expense_transaction_receipt_no",
        expensedata?.data?.results[0]?.expense_transaction_receipt_no
      );
      setValue("expense_type", expensedata?.data?.results[0]?.expense_type);
      setValue("gst_no", expensedata?.data?.results[0]?.gst_no);
      setValue("firm_name", expensedata?.data?.results[0]?.firm_name);
      setValue(
        "expense_tax_amount",
        expensedata?.data?.results[0]?.expense_tax_amount
      );
      setValue(
        "expense_tax_rate",
        expensedata?.data?.results[0]?.expense_tax_rate
      );
      setExpenseID(expensedata?.data?.results[0]?.expense_type);
      setPaymentID(expensedata?.data?.results[0]?.expense_payment_type);
    }
  }, [expensedata]);

  return (
    <Maincontent>
      <form onSubmit={handleSubmit(onSubmit)} className="h-full">
        <Breadcurm
          title="update expense"
          mainlink="expense /"
          thirdlink="create expense"
          submitbtn="Submit"
          urlbtn="cancel"
          url="/expense"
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
                selectLabel="payment method "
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

export default UpdateExpense;

{
  /* <div className="grid grid-cols-12 gap-x-4">
              <div className="w-full col-span-full md:col-span-6 xl:col-span-3 mb-3">
                <div className="w-full mb-1 text-left">
                  <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                    Attachments
                  </label>
                </div>

                <div className="flex items-center justify-center w-full h-40  border border-[--border] cursor-pointer">
                  <label
                    htmlFor="dropzone-file"
                    className="flex flex-col items-center justify-center w-full "
                  >
                    <div className="flex flex-col items-center justify-center ">
                      <BsFillCloudUploadFill className="text-[--green] text-font30 font-extrabold" />
                      <p className="mb-2 text-sm text-[--text-color] mt-2">
                        Drag and drop a image here or click
                      </p>
                      <div className="button mt-2">Upload</div>
                    </div>
                    <input id="dropzone-file" type="file" className="hidden" />
                  </label>
                </div>
              </div>
            </div> */
}
