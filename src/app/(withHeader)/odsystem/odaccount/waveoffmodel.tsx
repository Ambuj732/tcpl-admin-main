// WaveOffModel.tsx
"use client";
import { handleWaveOffAddModel } from "@/apiSection/odsystem/odaccount";
import { Button } from "@/component/Buttons/Button";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormTextarea from "@/component/forminputs/FormTextarea";
import Model from "@/component/Model";
import { waveOffSchema } from "@/component/validation/schema/OdSchema";
import { Globalcontext } from "@/global/GlobalContext";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import LedgerTable from "./LedgerTable";

type Inputs = yup.InferType<typeof waveOffSchema>;

function WaveOffModel({ model, setModel, editData }: any) {
  const { setReload } = Globalcontext();
  console.log("editData::: ", editData);

  const [tableStateSearch, setTableStateSearch] = useState("");
  const [responseLedger, setResponseLedger] = useState<any>(null);

  const { data: transData }: any = useGetDataSelect({
    url: "control_panel/over-draft/transh/",
    payload: {
      page_size: 10,
      page_number: 1,
      account_id: editData?.account_id,
      is_wave_off: true,
      search: tableStateSearch.trim(),
    },
    serarchvalue: tableStateSearch,
  });

  const transOption = transData?.data?.results?.map((item: any) => ({
    label: `Settled: ${item.is_setteld} | Amount: ${item.amount}`,
    value: item.tranche_id,
    amount: item.amount,
    is_setteld: item.is_setteld,
    account_id: item.account,
  }));

  const {
    setValue,
    handleSubmit,
    reset,
    control,
    watch,
    register,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(waveOffSchema),
  });

  const trancheId = watch("tranche_id");
  const accountId = watch("account_id");

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    if (selectedRows.length === 0) {
      toast.error("Please select at least one ledger row");
      return;
    }

    const payload = {
      account_id: data?.account_id,
      ledger_id: selectedRows.join(","),
      description: data?.description,
    };

    const response = await handleWaveOffAddModel(
      payload,
      "control_panel/over-draft/wave-off/"
    );
    if (response?.st === true) {
      toast.success("Wave Off Done Successfully");
      setModel(false);
      reset();
      setReload((p: any) => !p);
    } else {
      toast.error(response?.msg || "Wave Off Failed");
    }
  };

  const handleClose = () => {
    reset();
    setModel(false);
    setResponseLedger(null);
  };

  useEffect(() => {
    if (model) {
      reset({
        account_id: editData?.account_id || "",
        tranche_id: "",
        description: "",
      });

      setResponseLedger(null);
      setSelectedRows([]);
      setTableStateSearch("");
    }
  }, [model]);

  useEffect(() => {
    setSelectedRows([]);
  }, [responseLedger]);

  useEffect(() => {
    if (!trancheId || !accountId) return;

    const fetchLedger = async () => {
      const payload = {
        page_number: 1,
        page_size: 9999999,
        account_id: accountId,
        tranche_id: trancheId,
      };
      const response = await handleWaveOffAddModel(
        payload,
        "control_panel/over-draft/ledger/"
      );
      setResponseLedger(response);

      if (response?.st === true) {
        toast.success("Ledger Loaded Successfully");
      } else {
        toast.error(response?.msg || "Failed to load ledger");
      }
    };

    fetchLedger();
  }, [trancheId, accountId]);

  const [selectedRows, setSelectedRows] = useState([]);

  return (
    <Model
      model={model}
      handleClose={handleClose}
      modeltitle="Wave Off"
      className="min-h-[400px] min-w-[400px] max-w-[700px]"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <FormInputSelect
            selectLabel="Select Tranche"
            name="tranche_id"
            options={transOption}
            setSelectSearchValue={setTableStateSearch}
            errors={errors}
            control={control}
            mandatory={true}
            setValue={setValue}
            onChange={(selected: any) => {
              setValue("tranche_id", selected?.value);
              setValue("account_id", selected?.account_id);
            }}
          />

          {responseLedger?.st === true && responseLedger?.data?.length > 0 ? (
            <LedgerTable
              data={responseLedger?.data || []}
              selectedRows={selectedRows}
              setSelectedRows={setSelectedRows}
            />
          ) : null}

          {selectedRows.length > 0 && (
            <FormTextarea
              textAreaLable="Reason"
              textAreaname="description"
              textAreaplaceholder="enter reason"
              register={register}
              errors={errors}
              mandatory={true}
            />
          )}

          {selectedRows.length > 0 && (
            <div className="flex justify-between items-center gap-x-3 mt-4">
              <Button
                handleClear={() => {
                  reset();
                  setSelectedRows([]);
                  setResponseLedger([]);
                }}
                isSubmitting={isSubmitting}
              />
            </div>
          )}
        </div>
      </form>
    </Model>
  );
}

export default WaveOffModel;
