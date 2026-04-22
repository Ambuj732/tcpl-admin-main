"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import React, { useState } from "react";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import { SubmitHandler, useForm } from "react-hook-form";
import { productlist } from "@/component/validation/schema/StockSchema";
import FormInputText from "@/component/forminputs/FormInputText";
import FrominputDate from "@/component/forminputs/ForminputDate";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import FormInputFile from "@/component/forminputs/FormInputFile";
import FormTextEditor from "@/component/forminputs/FormTextEditor";
import { handleProductListAdd } from "@/apiSection/stock/Productcategory";
import useGetData from "@/lib/hooks/useGetData";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";

type Inputs = yup.InferType<typeof productlist>;

function AddProductList() {
  const [selectSearchValue, setSelectSearchValue] = useState("");
  const router = useRouter();

  const { data: category }: any = useGetDataSelect({
    url: "control_panel/device-category/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: selectSearchValue.trim(),
      fetch_sub_category: "true",
      // purchase_id: searchedId,
    },
    serarchvalue: selectSearchValue,
  });

  const categoryOption = category?.data?.results?.map((item: any) => {
    return {
      label: item.name + " (" + item.parent_name + ")",
      value: item.dc_id,
    };
  });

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
    resolver: yupResolver(productlist),
  });
  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
    const images = data.product_img;
    const formData = new FormData();
    formData.append("brand_name", data.brand_name);
    // formData.append("date", data.date);
    formData.append("description", data.description);
    formData.append("model_name", data.model_name);
    formData.append("price", data.price);
    formData.append("category_id", `${data.product_category}`);
    formData.append("stock_quantity", data.quantity);
    formData.append("model_number", data.model_number);
    // images?.forEach((image: any, index: number) => {
    //   formData.append(`product_img_${index}`, image);
    // });
    for (let i = 0; i < data.product_img?.length; i++) {
      formData.append(`product_image`, data.product_img[i]);
    }

    const response = await handleProductListAdd(
      formData,
      "control_panel/device-product/"
    );

    if (response?.st === true) {
      toast.success("product Created Successfully");
      router.push("/stock/productlist");
      reset();
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "product already exists.");
    } else {
      toast.error(response?.msg || "couldn't create product.");
    }
  };

  return (
    <>
      <Maincontent>
        <div className="h-[calc(100%-0px)] overflow-hidden ">
          <form onSubmit={handleSubmit(onSubmit)} className="h-full">
            <Breadcurm
              title="Add Product"
              mainlink="Stock / Product list / "
              thirdlink="Add Product"
              submitbtn="Submit"
              urlbtn="Cancel"
              url="/stock/productlist"
              isSubmitting={isSubmitting}
            />
            <div className="horizontal-scroll w-full h-[calc(100%-60px)] overflow-auto">
              <div className=" w-full  ">
                <div className=" py-4 w-full h-full ">
                  <div className="px-4 mb-3">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4">
                      <FormInputSelect
                        selectLabel="category"
                        options={categoryOption}
                        name="product_category"
                        setSelectSearchValue={setSelectSearchValue}
                        updateId={0}
                        setValue={setValue}
                        control={control}
                        errors={errors}
                        mandatory={true}
                      />
                      <FormInputText
                        inputLable="brand name"
                        inputname="brand_name"
                        inputplaceholder="enter Brand Name"
                        register={register}
                        errors={errors}
                        mandatory={true}
                      />
                      <FormInputText
                        inputLable="model name"
                        inputname="model_name"
                        inputplaceholder="enter Model Name"
                        register={register}
                        errors={errors}
                        mandatory={true}
                      />
                      {/* <FrominputDate
                        dateLabel="date"
                        dateName="date"
                        dateplaceholder="enter Date"
                        control={control}
                        errors={errors}
                        mandatory={true}
                      /> */}
                      <FormInputNumber
                        inputLable="price"
                        inputname="price"
                        inputplaceholder="enter Price"
                        register={register}
                        errors={errors}
                        mandatory={true}
                      />{" "}
                      <FormInputText
                        inputLable="model number"
                        inputname="model_number"
                        inputplaceholder="enter Model Number"
                        register={register}
                        errors={errors}
                        mandatory={true}
                      />
                      <FormInputNumber
                        inputLable="quantity"
                        inputname="quantity"
                        inputplaceholder="enter Quantity"
                        register={register}
                        errors={errors}
                        mandatory={true}
                      />
                    </div>
                    <FormTextEditor
                      style="w-full h-auto"
                      errors={errors}
                      editorLabel="Discreption"
                      editorName="description"
                      control={control}
                      mandatory={true}
                    />
                    <div className="grid md:grid-cols-2 xl:grid-cols-4 lg:grid-cols-3 gap-x-4">
                      <FormInputFile
                        imageLabel="Product images"
                        register={register}
                        errors={errors}
                        imageName="product_img"
                        multiple={true}
                        mandatory={true}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </Maincontent>
    </>
  );
}

export default AddProductList;
