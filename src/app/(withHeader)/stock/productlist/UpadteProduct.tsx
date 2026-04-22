"use client";
import { Button } from "@/component/Buttons/Button";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import Model from "@/component/Model";
import React, { useEffect } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { handleProductListUpdate } from "@/apiSection/admin/AdminApi";
import toast from "react-hot-toast";
import { Globalcontext } from "@/global/GlobalContext";
import EscapeKey from "@/component/Buttons/EscapeKey";

const UpadteProductModel = ({
  modal,
  setModal,
  productData,
}: {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  productData: any;
}) => {
  const { setReload } = Globalcontext();
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "all",
    resolver: yupResolver(
      yup.object({
        price: yup.string().required("Price is required"),
        stock_quantity: yup.string().required("Quantity is required"),
      })
    ),
  });

  const handelSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("product_id", `${productData.dp_id}`);
    formData.append("price", data.price);
    formData.append("stock_quantity", data.stock_quantity);

    const response = await handleProductListUpdate(formData);
    if (response?.status === "success") {
      toast.success("product Updated Successfully");
      setModal(false);
      setReload(response);
    } else {
      toast.error(response?.message || "couldn't update product.");
    }
  };

  const handleClose = () => {
    setModal(!modal);
    reset();
  };

  useEffect(() => {
    if (productData) {
      setValue("price", productData.price);
      setValue("stock_quantity", productData.stock_quantity);
    }
  }, [productData, modal]);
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
      <Model modeltitle="Update Product" model={modal}>
        <form onSubmit={handleSubmit(handelSubmit)} className="p-3">
          <FormInputNumber
            inputLable="Price"
            inputname="price"
            inputplaceholder="Price"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormInputNumber
            inputLable="Quantity"
            inputname="stock_quantity"
            inputplaceholder="Quantity"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <div className="flex justify-end gap-2">
            <Button
              handleClear={handleClose}
              clearValue="close"
              isSubmitting={isSubmitting}
            />
          </div>
        </form>
      </Model>
    </>
  );
};

export default UpadteProductModel;
