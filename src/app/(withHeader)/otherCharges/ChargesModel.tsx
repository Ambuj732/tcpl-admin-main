import { handleChargeUpdate } from "@/apiSection/charges/chargesApi";
import { Button } from "@/component/Buttons/Button";
import EscapeKey from "@/component/Buttons/EscapeKey";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputText from "@/component/forminputs/FormInputText";
import Model from "@/component/Model";
import { chargeSchema } from "@/component/validation/schema/Master";
import { Globalcontext } from "@/global/GlobalContext";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

type Inputs = yup.InferType<typeof chargeSchema>;

const chargeTypeOption = [{ value: "is_flat", label: "Fixed" }];

function ChargesModel({ model, setModel, chargeItem, itemId }: any) {
  const { setReload } = Globalcontext();

  const [selectSearchValue, setSelectSearchValue] = useState("");

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(chargeSchema),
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

  const hsnoption = hsndata?.data?.results?.map(
    (item: { hsnsac_id: string; hsnsac_code: string; tax_rate: string }) => {
      return {
        value: item.hsnsac_id,
        label: `${item.hsnsac_code} (${item.tax_rate}%)`,
      };
    }
  );

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const response = await handleChargeUpdate(
      data,
      itemId,
      "control_panel/admin/other/charges/"
    );

    if (response?.st === true) {
      toast.success(response?.msg);
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg);
    } else {
      toast.error(response?.msg || "couldn't upadte charges.");
    }
  };

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  useEffect(() => {
    const selectedChargeHsn = hsnoption?.find(
      (item: { label: string }) => item?.label === chargeItem?.hsn_sac
    );
    setValue("hsn_code", selectedChargeHsn?.value);
    setValue("charge_type", chargeItem?.charge_type);
    setValue("charge", chargeItem?.charge);
    setValue("name", chargeItem?.oc_name);
  }, [chargeItem, hsnoption, model, setValue]);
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
    <Model modeltitle="update Charges" model={model} handleClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <FormInputText
            inputLable="Charge Name"
            inputname="name"
            inputplaceholder="enter charge name"
            register={register}
            errors={errors}
            mandatory={false}
            disabled={true}
          />

          <FormInputSelect
            name="hsn_code"
            selectLabel="HSN Code"
            setSelectSearchValue={setSelectSearchValue}
            options={hsnoption}
            control={control}
            errors={errors}
            mandatory={true}
          />

          <FormInputSelect
            name="charge_type"
            selectLabel="Charge Type"
            setSelectSearchValue={() => {}}
            options={chargeTypeOption}
            control={control}
            errors={errors}
            mandatory={true}
          />

          <FormInputText
            inputLable="charge"
            inputname="charge"
            inputplaceholder="enter charge"
            register={register}
            errors={errors}
            mandatory={true}
          />

          <div className="flex justify-between items-center gap-x-3">
            <Button handleClear={() => reset()} isSubmitting={isSubmitting} />
          </div>
        </div>
      </form>
    </Model>
  );
}

export default ChargesModel;
