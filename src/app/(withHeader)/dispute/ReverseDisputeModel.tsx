"use client";
import { handleReverseTransactionDispute } from "@/apiSection/dispute/ReverseTransaction";
import { Button } from "@/component/Buttons/Button";
import EscapeKey from "@/component/Buttons/EscapeKey";
import FormInputText from "@/component/forminputs/FormInputText";
import FormTextarea from "@/component/forminputs/FormTextarea";
import Model from "@/component/Model";
import { Globalcontext } from "@/global/GlobalContext";
import useGetData from "@/lib/hooks/useGetData";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

const reverseTransactionSchema = yup.object().shape({
  service_id: yup.string().required("Service is required"),
  transaction_id: yup.string().required("Transaction ID is required"),
  description: yup.string().required("Description is required"),
});

interface ReverseTransactionDisputeModelProps {
  modalToggle: boolean;
  setModalToggle: React.Dispatch<React.SetStateAction<boolean>>;
  reverseItem?: any;
  isReverse?: string;
}

type Inputs = yup.InferType<typeof reverseTransactionSchema>;
const ReverseTransactionDisputeModel = ({
  modalToggle,
  setModalToggle,
  reverseItem,
  isReverse,
}: ReverseTransactionDisputeModelProps) => {
  const { setReload } = Globalcontext();

  const [refreshTime, setRefreshTime] = useState("");
  const [checkTransactionButton, setCheckTransactionButton] = useState(false);
  console.log("checkTransactionButton::: ", checkTransactionButton);

  const transactionId = reverseItem?.transaction_id;
  console.log("transactionId::: ", transactionId);
  const spId = reverseItem?.sp_id;
  const spName = reverseItem?.sp_name;
  const adminId = reverseItem?.admin_id;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(reverseTransactionSchema),
  });

  //   const { service_id } = watch();

  //   const { allData: selectData, setSearch } = useAdminGetData({
  //     URL: "admin_hub/transaction-dispute/",
  //   });

  //   const selectOption = selectData?.map(
  //     (item: { sp_id: string; provider_label: string }) => ({
  //       value: item?.sp_id,
  //       label: item?.provider_label,
  //     })
  //   );

  const { data: reverseTransaction, tableLoader }: any = useGetData({
    url: "control_panel/admin/transaction-dispute/",
    payload: {
      transaction_id: transactionId,
      sp_id: spId,
      admin_id: adminId,
      is_fetch: true,
      page_number: undefined,
      page_size: undefined,
    },
    refresh: refreshTime,
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: Inputs) => {
    const formData = new FormData();
    formData.append("sp_id", spId);
    formData.append("transaction_id", data.transaction_id);
    formData.append("admin_id", adminId);
    formData.append("is_reverse", "true");
    formData.append("description", data.description);
    formData.append("dispute_status", isReverse || "");

    const response = await handleReverseTransactionDispute(
      formData,
      "control_panel/admin/transaction-dispute/"
    );
    if (response?.status === "success") {
      toast.success(response?.message || response?.msg);
      setModalToggle(false);
      reset();
      setReload(new Date());
    } else {
      toast.error(response?.message || response?.msg);
    }
  };

  useEffect(() => {
    if (transactionId) {
      setValue("transaction_id", transactionId);
      setValue("service_id", spName);
    }
  }, [transactionId]);

  useEffect(() => {
    if (
      transactionId &&
      (reverseTransaction as unknown as { status: string })?.status !==
        undefined
    ) {
      if (
        (reverseTransaction as unknown as { status: string })?.status ===
        "success"
      ) {
        toast.success(
          (reverseTransaction as unknown as { message: string })?.message ||
            (reverseTransaction as unknown as { msg: string })?.msg
        );
        setCheckTransactionButton(true);
      } else {
        toast.error(
          (reverseTransaction as unknown as { message: string })?.message ||
            (reverseTransaction as unknown as { msg: string })?.msg ||
            "no transaction found"
        );
      }
    }
  }, [reverseTransaction]);

  const handleClose = () => {
    setModalToggle(false);
    reset();
  };

  useEffect(() => {
    if (modalToggle) {
      EscapeKey({
        Modal: modalToggle,
        onClose: () => {
          handleClose();
        },
      });
    }
  }, [modalToggle]);

  return (
    <>
      <Model
        model={modalToggle}
        modeltitle={
          isReverse === "SETTLED" ? "Release Transaction" : "Reject Transaction"
        }
        className="max-w-[800px]"
      >
        <form className="p-4" onSubmit={handleSubmit(onSubmit)}>
          <FormInputText
            inputname="service_id"
            inputLable="Service"
            inputplaceholder="Service"
            register={register}
            errors={errors}
            mandatory={true}
            disabled={true}
          />

          <FormInputText
            inputname="transaction_id"
            inputLable="Transaction ID"
            inputplaceholder="Transaction ID"
            register={register}
            errors={errors}
            mandatory={true}
            disabled={true}
          />

          {isReverse === "SETTLED" && (
            <>
              {transactionId && !checkTransactionButton && (
                <button
                  type="button"
                  onClick={() => {
                    setRefreshTime(new Date().toString());
                  }}
                  className="btn-blue uppercase font-semibold cursor-pointer"
                  disabled={tableLoader}
                >
                  {tableLoader ? "Loading..." : "Check Transaction"}
                </button>
              )}
              <div className="overflow-x-auto scrollBar mb-3">
                <table className="border border-[--border] max-w-full">
                  <thead>
                    <tr>
                      <th className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                        user ID
                      </th>
                      <th className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                        Effective Wallet
                      </th>
                      <th className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                        Effective Type
                      </th>
                      <th className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                        Reverse Type
                      </th>
                      <th className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                        Current Balance
                      </th>
                      <th className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                        Effective Amount
                      </th>
                      <th className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                        New Balance
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(
                      reverseTransaction as {
                        data: {
                          results: {
                            id: string;
                            pud_unique_id: string;
                            effective_wallet: string;
                            effective_type: string;
                            reverse_type: string;
                            current_balance: string;
                            effective_amt: string;
                            new_balance: string;
                          }[];
                        };
                      }
                    )?.data?.results?.map(
                      (item: {
                        id: string;
                        pud_unique_id: string;
                        effective_wallet: string;
                        effective_type: string;
                        reverse_type: string;
                        current_balance: string;
                        effective_amt: string;
                        new_balance: string;
                      }) => (
                        <tr key={item.id}>
                          <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                            {item.pud_unique_id}
                          </td>
                          <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                            {item.effective_wallet}
                          </td>
                          <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                            {item.effective_type}
                          </td>
                          <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                            {item.reverse_type}
                          </td>
                          <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                            {item.current_balance}
                          </td>
                          <td
                            className={`border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start ${
                              item.reverse_type === "CR"
                                ? "text-green-500"
                                : "text-red-500"
                            }`}
                          >
                            {item.effective_amt}
                          </td>
                          <td className="border border-[--border] px-2 py-2 whitespace-nowrap text-[13px] text-start">
                            {item.new_balance}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}

          <FormTextarea
            textAreaLable="Description"
            textAreaname="description"
            textAreaplaceholder="Description"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <div className="flex justify-center pt-2 gap-2">
            <Button
              handleClear={() => {
                handleClose();
              }}
              clearValue="Close"
              isSubmitting={isSubmitting}
            />
            {/* <ModalButton
                isSubmitting={isSubmitting}
                handleClose={() => {
                  reset();
                  setModalToggle(false);
                }}
              /> */}
          </div>
        </form>
      </Model>
    </>
  );
};
export default ReverseTransactionDisputeModel;
