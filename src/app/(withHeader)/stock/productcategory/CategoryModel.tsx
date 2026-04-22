import {
  handleProductCategoryAddModel,
  handleProductCategoryUpdateModel,
} from "@/apiSection/stock/Productcategory";
import { Button } from "@/component/Buttons/Button";
import EscapeKey from "@/component/Buttons/EscapeKey";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputText from "@/component/forminputs/FormInputText";
import FormTextarea from "@/component/forminputs/FormTextarea";
import Model from "@/component/Model";
import { productCategory } from "@/component/validation/schema/StockSchema";
import { Globalcontext } from "@/global/GlobalContext";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

type Inputs = yup.InferType<typeof productCategory>;

function CategoryModel({ model, setModel, item }: any) {
  const [selectSearchValue, setSelectSearchValue] = useState("");
  const { setReload } = Globalcontext();

  const { data: category }: any = useGetDataSelect({
    url: "control_panel/device-category/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: selectSearchValue.trim(),
    },
    serarchvalue: selectSearchValue,
  });

  const categoryOption = category?.data?.results?.map((item: any) => {
    return {
      label: item.name,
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
    resolver: yupResolver(productCategory),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const formData = new FormData();
    formData.append("name", data.category_name);
    formData.append("parent_id", getValues("parent_category_id") || 0);
    formData.append("description", data.category_description);

    const response = await handleProductCategoryAddModel(
      formData,
      "control_panel/device-category/"
    );

    if (response?.st === true) {
      toast.success("product category Created Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "product category already exists.");
    } else if (response?.st === false) {
      toast.error(response?.msg || "couldn't create product category.");
    }
  };

  const onSubmitUpdate: SubmitHandler<Inputs> = async (data) => {
    const formData = new FormData();
    formData.append("dc_id", item?.dc_id);
    formData.append("name", data.category_name);
    formData.append("parent_id", getValues("parent_category_id"));
    formData.append("description", data.category_description);

    const response = await handleProductCategoryUpdateModel(
      formData,
      "control_panel/device-category/"
    );

    if (response?.st === true) {
      toast.success("product category updated Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "product category already exists.");
    } else if (response?.st === false) {
      toast.error(response?.msg || "couldn't create product category.");
    }
  };

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  useEffect(() => {
    if (item?.dc_id) {
      setValue("category_name", item?.name);
      setValue("parent_category_id", item?.parent_id);
      setValue("category_description", item?.description);
    }
  }, [item, model]);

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
    <Model
      modeltitle={item?.dc_id ? "Update category" : "Add category"}
      model={model}
      handleClose={handleClose}
    >
      <form
        onSubmit={
          item?.dc_id > 0
            ? handleSubmit(onSubmitUpdate)
            : handleSubmit(onSubmit)
        }
      >
        <div className="p-4">
          <FormInputText
            inputLable="Category Name"
            inputname="category_name"
            inputplaceholder="Category Name"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <FormInputSelect
            selectLabel="Parent Category"
            options={categoryOption}
            name="parent_category_id"
            setSelectSearchValue={setSelectSearchValue}
            updateId={item?.parent_category_id || 0} // {getValues("parent_category_id")}
            control={control}
            errors={errors}
            mandatory={false}
            setValue={setValue}
          />
          <FormTextarea
            textAreaLable="Description"
            textAreaname="category_description"
            textAreaplaceholder="Description"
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

export default CategoryModel;
