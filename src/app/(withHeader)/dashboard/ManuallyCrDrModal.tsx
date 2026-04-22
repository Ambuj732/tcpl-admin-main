import alertimg from "@/img/alertimg.jpg";
import { handleManuallyCrDr } from "@/apiSection/dashbord/DashbordApi";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputText from "@/component/forminputs/FormInputText";
import Model from "@/component/Model";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import FormTextEditor from "@/component/forminputs/FormTextEditor";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import FormTextarea from "@/component/forminputs/FormTextarea";

const typeOption = [
  { value: "CR", label: "Credit" },
  { value: "DR", label: "Debit" },
];

const walletOption = [
  { value: "main_wallet", label: "Main Wallet" },
  { value: "cashin_wallet", label: "Cashin Wallet" },
];

const ManuallyCrDrSchema = yup.object({
  admin_id: yup.string().required("Admin is required"),
  service_id: yup.string().required("Service is required"),
  transaction_id: yup
    .string()
    .test(
      "conditional-required",
      "Transaction ID is required",
      (value, context) => {
        if (context.parent.service_id !== "other") {
          return value !== "";
        }
        return true;
      }
    ),
  amount: yup
    .string()
    .test("conditional-required", "Amount is required", (value, context) => {
      if (context.parent.service_id === "other") {
        return value !== "";
      }
      return true;
    }),
  wallet_id: yup
    .string()
    .test("conditional-required", "Wallet is required", (value, context) => {
      if (context.parent.service_id === "other") {
        return value !== "";
      }
      return true;
    }),
  type: yup
    .string()
    .test("conditional-required", "Type is required", (value, context) => {
      if (context.parent.service_id === "other") {
        return value !== "";
      }
      return true;
    }),
  reason: yup.string().required("Reason is required"),
});

const ManuallyCrDrModal = ({
  model,
  setModel,
}: {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [adminSearch, setAdminSearch] = useState("");
  const [serviceSearch, setServiceSearch] = useState("");
  const [fatchLoading, setFatchLoading] = useState(false);
  const [fetchData, setFetchData] = useState([]);
  const [confirmModal, setConfirmModal] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "all",
    resolver: yupResolver(ManuallyCrDrSchema),
  });

  const fetchTransaction = async () => {
    if (!watch("admin_id")) {
      toast.error("Please select the admin");
      return;
    }
    if (!watch("service_id")) {
      toast.error("Please select the service");
      return;
    }
    if (!watch("transaction_id")) {
      toast.error("Please fill the transaction id");
      return;
    }

    setFatchLoading(true);
    const formData = new FormData();
    formData.append("admin_id", watch("admin_id"));
    formData.append("sp_id", watch("service_id"));
    formData.append("transaction_id", watch("transaction_id") || "");
    formData.append("is_fetch_amount", "true");
    const response = await handleManuallyCrDr({ formData });
    console.log("response?.data::: ", response);
    if (response?.status === "success") {
      setFetchData(response?.data?.results);
    } else {
      toast.error(response?.message);
    }
    setFatchLoading(false);
  };

  const { data: adminData }: any = useGetDataSelect({
    url: "control_panel/SaAdmin/",
    payload: {
      page_size: 20,
      page_number: 1,
      search: adminSearch.trim(),
    },

    serarchvalue: adminSearch,
  });

  const adminOption = adminData?.data?.results?.map((item: any) => ({
    value: item.admin_id,
    label: item.name,
  }));

  const { data: serviceData }: any = useGetDataSelect({
    url: "control_panel/ServiceProvider/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: serviceSearch.trim(),
    },

    serarchvalue: serviceSearch,
  });

  const serviceOption =
    serviceData?.data?.results?.map((item: any) => ({
      value: item.sp_id,
      label: item.sp_name,
    })) || [];

  const serviceOptionWithOther = [
    ...serviceOption,
    { value: "other", label: "Other" },
  ];

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    console.log("data::: ", data);

    const formData = new FormData();
    formData.append("admin_id", data.admin_id);
    if (data.service_id !== "other") {
      formData.append("sp_id", data.service_id);
      formData.append("transaction_id", data.transaction_id);
    } else {
      formData.append("amount", data.amount);
      formData.append("wallet", data.wallet_id);
      formData.append("charge_type", data.type);
    }
    formData.append("description", data.reason);
    const response = await handleManuallyCrDr({ formData });
    console.log("response?.data::: ", response);
    if (response?.status === "success") {
      toast.success(response?.message);
      setModel(false);
      reset();
    } else {
      toast.error(response?.message);
    }
  };

  useEffect(() => {
    if (watch("service_id") !== "other") {
      setValue("amount", "");
      setValue("wallet_id", "");
      setValue("type", "");
    }
  }, [watch("service_id")]);

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="z-[5] fixed top-0 right-0 left-0 ">
          <Model model={confirmModal} modeltitle="confirm Manually Cr Dr">
            <div className="p-4">
              <div className="w-full mx-auto text-center mb-4">
                <Image
                  src={alertimg}
                  width={0}
                  height={0}
                  alt=""
                  className="text-center max-w-[300px] mx-auto w-full"
                />
                <p className="text-[--text-color] text-center text-font17 font-medium capitalize">
                  Are you sure you want to Manually Cr Dr?
                </p>
              </div>
              <div className="flex justify-center items-center gap-3">
                <button
                  type="button"
                  className="button w-full"
                  onClick={() => setConfirmModal(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="button w-full"
                  disabled={isSubmitting}
                >
                  Submit
                </button>
              </div>
            </div>
          </Model>
        </div>

        <Model
          model={model}
          modeltitle="Manually Cr Dr"
          className="md:max-w-[800px]"
          handleClose={() => {
            setModel(false);
            reset();
          }}
        >
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3 items-end">
              <FormInputSelect
                options={adminOption}
                name="admin_id"
                selectLabel="admin"
                setValue={setValue}
                setSelectSearchValue={setAdminSearch}
                control={control}
                errors={errors}
                mandatory={true}
              />{" "}
              <FormInputSelect
                options={serviceOptionWithOther}
                name="service_id"
                selectLabel="service"
                setValue={setValue}
                setSelectSearchValue={setServiceSearch}
                control={control}
                errors={errors}
                mandatory={true}
              />{" "}
              {watch("service_id") !== "other" && (
                <>
                  <FormInputText
                    inputLable="Transaction ID"
                    inputname="transaction_id"
                    inputplaceholder="Enter the transaction id"
                    register={register}
                    errors={errors}
                    mandatory={true}
                  />

                  <button
                    type="button"
                    className="button !h-10 mb-4 !w-fit"
                    disabled={fatchLoading}
                    onClick={() => fetchTransaction()}
                  >
                    {fatchLoading ? "Loading..." : "fetch"}
                  </button>
                </>
              )}
              {watch("service_id") === "other" && (
                <>
                  <FormInputText
                    inputLable="Amount"
                    inputname="amount"
                    inputplaceholder="Enter the amount"
                    register={register}
                    errors={errors}
                    mandatory={true}
                  />
                  <FormInputSelect
                    options={walletOption}
                    name="wallet_id"
                    selectLabel="wallet"
                    setValue={setValue}
                    setSelectSearchValue={setServiceSearch}
                    control={control}
                    errors={errors}
                    mandatory={true}
                  />{" "}
                  <FormInputSelect
                    options={typeOption}
                    name="type"
                    selectLabel="type"
                    setValue={setValue}
                    setSelectSearchValue={setServiceSearch}
                    control={control}
                    errors={errors}
                    mandatory={true}
                  />{" "}
                </>
              )}
            </div>

            {fetchData.length > 0 && (
              <div className="w-full mb-4 max-h-[400px] overflow-y-auto overflow-x-hidden horizontal-scroll">
                <table className="w-full border-collapse border border-[--border]">
                  <thead className="">
                    <tr className="text-start font-semibold uppercase text-font14 border-b border-[--border] bg-[--background]">
                      <th className="p-2 text-start">amount </th>
                      <th className="p-2 text-start">type</th>
                      <th className="p-2 text-start">wallet</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fetchData.map((item: any) => (
                      <tr key={item.id} className="border-b border-[--border]">
                        <td className="text-start px-2">
                          {item.effective_amt}
                        </td>
                        <td className="text-start px-2">
                          {item.effective_type}
                        </td>
                        <td className="text-start px-2">
                          {item.effective_wallet}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* {fetchData.map((item: any) => (
                <div key={item.id} className="flex items-center gap-2">
                  {/* <input
                    type="checkbox"
                    className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                  /> *
                  <p>{item.effective_amt}</p>
                </div>
              ))} */}
              </div>
            )}

            <FormTextarea
              textAreaLable="Reason"
              textAreaname="reason"
              textAreaplaceholder="Reason"
              register={register}
              errors={errors}
              mandatory={true}
            />

            {(fetchData.length > 0 || watch("type")) && (
              <div className="flex justify-center items-center gap-3">
                <button
                  type="button"
                  className="button w-full"
                  onClick={() => {
                    setModel(false);
                    reset();
                  }}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="button w-full"
                  disabled={isSubmitting}
                  onClick={async () => {
                    const isValid = await trigger();
                    if (isValid && !confirmModal) {
                      setConfirmModal(true);
                    }
                  }}
                >
                  Submit
                </button>
              </div>
            )}
          </div>
        </Model>
      </form>
    </>
  );
};

export default ManuallyCrDrModal;
