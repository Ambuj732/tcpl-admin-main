import React, { useEffect, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import { handleserialNumberExportModel } from "@/apiSection/admin/AdminApi";
import Model from "@/component/Model";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import { Button } from "@/component/Buttons/Button";
import { Globalcontext } from "@/global/GlobalContext";
import EscapeKey from "@/component/Buttons/EscapeKey";

type Inputs = {
  product_id: string;
};

const exportSchema: yup.ObjectSchema<Inputs> = yup.object({
  product_id: yup.string().required("Product id must be provided"),
});

const ExportModal = ({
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
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "all",
    resolver: yupResolver(exportSchema),
  });

  const onsubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("product_id", data.product_id);
    formData.append("export_serial_file", "true");

    const response = await handleserialNumberExportModel(formData);
    if (response?.status === "success") {
      toast.success("serial number exported successfully");
      reset();
      setModal(false);
      setReload(response);
      window.open(response.file_url, "_blank");
    } else {
      toast.error(response?.message || "couldn't export serial number.");
    }
  };
  const handleClose = () => {
    setModal(!modal);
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
      <Model model={modal} modeltitle="export serial number">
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

export default ExportModal;
