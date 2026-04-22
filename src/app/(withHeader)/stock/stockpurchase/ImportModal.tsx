import React, { useEffect, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import Model from "@/component/Model";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputFile from "@/component/forminputs/FormInputFile";
import { Button } from "@/component/Buttons/Button";
import { handleserialNumberExportModel } from "@/apiSection/admin/AdminApi";
import { Globalcontext } from "@/global/GlobalContext";
import EscapeKey from "@/component/Buttons/EscapeKey";

type Inputs = {
  product_id: string;
  serial_file: FileList;
};

const exportSchema: yup.ObjectSchema<Inputs> = yup.object({
  product_id: yup.string().required("Product id must be provided"),
  serial_file: yup.mixed<FileList>().required("File is required"),
});

const ImportModal = ({
  modal,
  setModal,
}: {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { setReload } = Globalcontext();
  const [searchProduct, setSearchProduct] = useState("");

  const { data: product }: any = useGetDataSelect({
    url: "control_panel/device-product/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: searchProduct.trim(),
    },
    serarchvalue: searchProduct,
  });

  const productOptions = product?.data?.results?.map((item: any) => ({
    value: item.dp_id,
    label: item.name,
  }));

  const {
    handleSubmit,
    reset,
    control,
    register,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "all",
    resolver: yupResolver(exportSchema),
  });

  const onsubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("product_id", data.product_id);
    formData.append("serial_file", data.serial_file[0]);

    const response = await handleserialNumberExportModel(formData);
    if (response?.status === "success") {
      toast.success(response?.message);
      reset();
      setModal(false);
      setReload(response);
    } else {
      toast.error(response?.message || "couldn't import serial number.");
    }
  };

  const handleClose = () => {
    setModal(false);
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
      <Model model={modal} modeltitle="import serial number">
        <form className="p-3" onSubmit={handleSubmit(onsubmit)}>
          <FormInputSelect
            options={productOptions}
            selectLabel="product id"
            setSelectSearchValue={setSearchProduct}
            control={control}
            errors={errors}
            name="product_id"
            mandatory
          />{" "}
          <FormInputFile
            imageLabel="serial number file"
            errors={errors}
            mandatory
            imageName="serial_file"
            register={register}
            accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
          />
          <div className="flex gap-2">
            <Button
              isSubmitting={isSubmitting}
              handleClear={() => {
                setModal(false);
              }}
              clearValue="close"
            />
          </div>
        </form>
      </Model>
    </>
  );
};

export default ImportModal;

// import React from 'react'

// const ImportModal = () => {
//   return (
//     <div>ImportModal</div>
//   )
// }

// export default ImportModal
