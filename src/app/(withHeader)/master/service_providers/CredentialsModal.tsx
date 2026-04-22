import { handleCredentials } from "@/apiSection/master/serviceProviderApi";
import { Button } from "@/component/Buttons/Button";
import EscapeKey from "@/component/Buttons/EscapeKey";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputText from "@/component/forminputs/FormInputText";
import Model from "@/component/Model";
import { Globalcontext } from "@/global/GlobalContext";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
];

const credentialsSchema = yup.object().shape({
  plateform_fee_type: yup.string().required("plateform fee type is required"),
  plateform_fee: yup.string().required("plateform fee is required"),
});

// Function to create dynamic schema based on required_key
const createCredentialsSchema = (requiredKeys: string[] = []) => {
  // Base schema fields
  const baseSchema = {
    plateform_fee_type: yup.string().required("Platform fee type is required"),
    plateform_fee: yup.string().required("Platform fee is required"),
  };

  // Dynamically add required_key fields to the schema
  const dynamicFields = requiredKeys.reduce((acc, item: any) => {
    acc[item.key] = yup.string().required(`${item.key} is required`);
    return acc;
  }, {} as Record<string, any>);

  // Combine base schema with dynamic fields
  return yup.object().shape({
    ...baseSchema,
    ...dynamicFields,
  });
};

const CredentialsModal = ({
  modal,
  setModel,
  credentialsItem,
  setCredentialsItem,
}: {
  modal: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  credentialsItem: any;
  setCredentialsItem: React.Dispatch<React.SetStateAction<any>>;
}) => {
  const { setReload } = Globalcontext();

  const credentialsSchema = createCredentialsSchema(
    credentialsItem?.required_key?.length > 0
      ? credentialsItem?.required_key
      : []
  );

  type Inputs = yup.InferType<typeof credentialsSchema>;

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(credentialsSchema),
  });
  const onsubmit: SubmitHandler<Inputs> = async (data: any) => {
    // Create a FormData instance
    const formData = new FormData();
    formData.append("sp_id", `${credentialsItem?.sp_id}`);
    formData.append("plateform_fee", `${data.plateform_fee}`);
    formData.append("plateform_fee_type", `${data.plateform_fee_type}`);

    // Filter and extract only the required keys and their values from data
    const credentialsData: Record<string, string> = {};
    credentialsItem?.required_key?.forEach((item: any) => {
      const key = item.key; // e.g., 'ApiToken'
      if (
        key in data &&
        data[key] !== undefined &&
        data[key] !== null &&
        data[key] !== ""
      ) {
        credentialsData[key] = data[key];
      }
    });

    // Append the JSON stringified credentialsData to formData
    if (Object.keys(credentialsData).length > 0) {
      formData.append("credentials_data", JSON.stringify(credentialsData));
    }

    const response = await handleCredentials(formData);
    if (response?.st === true) {
      toast.success(response?.msg);
      setModel(false);
      setCredentialsItem({});
      reset();
      setReload(response);
    } else {
      toast.error(response?.msg);
    }

    // Here you can send formData to an API, e.g., using fetch:
    // fetch('/your-api-endpoint', {
    //   method: 'POST',
    //   body: formData,
    // });
  };

  useEffect(() => {
    setValue("plateform_fee_type", credentialsItem?.plateform_fee_type);
    setValue("plateform_fee", credentialsItem?.plateform_fee);

    credentialsItem?.required_key?.forEach((item: any) => {
      setValue(item.key, credentialsItem?.credentials_json?.[item.key]);
    });
  }, [credentialsItem]);

  const handleClose = () => {
    setModel(false);
    reset();
  };

  useEffect(() => {
    if (modal) {
      EscapeKey({
        Modal: modal,
        onClose: () => {
          handleClose();
        },
      });
    }
  }, [modal]);

  return (
    <>
    
      <form onSubmit={handleSubmit(onsubmit)}>
        <Model model={modal} modeltitle="Creat Credentials">
          <div className="p-4">
            <FormInputSelect
              name="plateform_fee_type"
              selectLabel="plateform fee type"
              setSelectSearchValue={""}
              options={ChargeRateTypeOption}
              control={control}
              errors={errors}
              mandatory={true}
            />{" "}
            <FormInputText
              inputLable="plateform fee"
              inputname="plateform_fee"
              register={register}
              errors={errors}
              mandatory={true}
              inputplaceholder="enter label"
            />
            {credentialsItem?.required_key?.map((item: any) => {
              return (
                <FormInputText
                  inputLable={item.key}
                  inputname={item.key}
                  register={register}
                  errors={errors}
                  mandatory={true}
                  inputplaceholder="enter label"
                  key={item.key}
                />
              );
            })}
            <div className="flex justify-center gap-2">
              <Button
                clearValue="Cancel"
                handleClear={() => {
                  setModel(false);
                  setCredentialsItem({});
                  reset();
                }}
                isSubmitting={isSubmitting}
              />
            </div>
          </div>
        </Model>
      </form>
    </>
  );
};

export default CredentialsModal;
