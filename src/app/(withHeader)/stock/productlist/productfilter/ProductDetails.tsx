import Image from "next/image";
import React, { useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import useZustand from "@/global/zustand/useZustand";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { RiCheckFill, RiCloseFill, RiEdit2Fill } from "react-icons/ri";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import toast from "react-hot-toast";
import { handleProductListUpdate } from "@/apiSection/admin/AdminApi";
import { Globalcontext } from "@/global/GlobalContext";

function ProductDetails({ setSelectedItem }: any) {
  const { setReload } = Globalcontext();

  const [actionDropDown, setActionDorpDown] = useState(false);
  const [editPrice, setEditPrice] = useState(false);
  const { productData } = useZustand((state: any) => state);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    mode: "all",
    resolver: yupResolver(
      yup.object({
        price: yup.string().required("Price is required"),
      })
    ),
  });

  const dataPrice = watch("price");

  const handleEditPrice = () => {
    setEditPrice(!editPrice);
    setValue("price", dataPrice ?? productData.price);
  };

  const onSubmit = async (data: any) => {
    const formData = new FormData();
    formData.append("product_id", `${productData.dp_id}`);
    formData.append("price", data.price);

    const response = await handleProductListUpdate(formData);
    if (response?.status === "success") {
      toast.success("product Updated Successfully");
      setEditPrice(false);
      setReload(response);
    } else {
      toast.error(response?.message || "couldn't update product.");
    }
  };
  return (
    <div className="w-full xl:border-none border border-[--border] horizontal-scroll xl:relative fixed xl:h-full overflow-auto h-[100vh] bg-[--bg-white] max-w-[500px] top-0 right-0 bottom-0 z-[50]">
      <div className="px-3 py-2 border-b border-[--border] w-full flex justify-between">
        <div className="w-full flex justify-start items-center gap-x-3">
          <h5 className="text-font14 text-[--text-color] font-semibold">
            Product Details
          </h5>
        </div>
        <div className="w-full relative flex justify-end">
          <button
            type="button"
            onClick={() => setActionDorpDown(!actionDropDown)}
          >
            <BsThreeDots className="size-6 text-[--green]" />
          </button>
          {actionDropDown && (
            <div className="absolute top-[30px] z-[1] right-0 bg-[--white] drop-shadow-xl  border border-[--border] min-w-[110px] ">
              <ul className="m-0 p-0">
                <li
                  onClick={() => {
                    setSelectedItem(0);
                    setActionDorpDown(!actionDropDown);
                  }}
                  className=" border-b-[1px] border-b-[--border] hover:bg-[--background] py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
                >
                  close
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* {productData?.product_img?.length > 0 && (
        <div className="p-3 border-b border-[--border]  w-full">
          <div className="mb-3 w-full flex justify-center items-center">
            <Image
              src={productData?.product_img[topImage]}
              width={3000}
              height={0}
              alt=""
              className="max-h-[200px]"
            />
          </div>

          <div className="flex justify-center items-center gap-x-2">
            {productData?.product_img?.map((item: any, index: any) => (
              <div
                className="cursor-pointer w-full rounded-md border border-[--border] overflow-hidden max-w-[65px] h-[45px]"
                key={index}
                onClick={() => setTopImage(index)}
              >
                <Image
                  src={item}
                  width={3000}
                  height={100}
                  alt=""
                  quality={100}
                  className="rounded-md w-full h-full bg-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )} */}

      <Image
        src={productData?.product_image_url}
        width={3000}
        height={0}
        alt=""
        className="max-h-[200px]"
      />

      <div className=" p-3 border-b border-[--border] w-full">
        <div className="flex justify-between items-center w-full mb-2">
          <div>
            <h5 className="text-font14 text-[--text-color] font-semibold mb-1">
              {productData.name}
            </h5>
            <p className="text-font14 text-[--text-color] font-normal">
              {productData.model_name}
            </p>
          </div>

          {editPrice ? (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="flex items-end  gap-x-2">
                <FormInputNumber
                  inputLable="Price"
                  inputname="price"
                  inputplaceholder="Price"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />{" "}
                <button
                  type="submit"
                  className="cursor-pointer border border-greenBlueish text-greenBlueish mb-4"
                >
                  <RiCheckFill />
                </button>
                <p
                  className="cursor-pointer border border-err text-err mb-4"
                  onClick={() => handleEditPrice()}
                >
                  <RiCloseFill />
                </p>
              </div>
            </form>
          ) : (
            <div className="text-font14 text-[--text-color] font-normal flex items-center gap-x-2">
              ₹{dataPrice ?? productData.price}
              <p onClick={handleEditPrice}>
                <RiEdit2Fill className="text-[--green] cursor-pointer" />
              </p>
            </div>
          )}
        </div>
        <p
          className="text-font14 font-normal text-[--color] poppins group-hover:text-[--bg-white] dotted-list"
          dangerouslySetInnerHTML={{
            __html: productData.description,
          }}
        />
      </div>
      <div className=" p-3 border-b border-[--border] w-full">
        <div className="flex justify-between items-center w-full mb-2">
          <div>
            <h5 className="text-font14 text-[--text-color] font-normal  mb-1">
              Stock Quantity
            </h5>
            <p className="text-font14 text-[--text-color] font-semibold ">
              {productData.stock_quantity}
            </p>
          </div>
          <label
            htmlFor=""
            className={`${
              productData.stock_quantity > 0
                ? "text-[--green] border-[--green]"
                : "text-[--red] border-[--red]"
            } border  rounded-sm px-4 py-1  text-font14 font-normal`}
          >
            {productData.stock_quantity > 0 ? "In Stock" : "Out of Stock"}
          </label>
        </div>
      </div>
      <div className=" p-3 border-b border-[--border] w-full">
        <div className="flex justify-between items-center w-full">
          <div>
            <h5 className="text-font14 text-[--text-color] font-normal  mb-1">
              Serial Numbers
            </h5>
            <p className="text-font14 text-[--text-color] font-semibold ">
              {productData.serial_numbers}
            </p>
          </div>
        </div>
      </div>
      {/* <div className=" p-3 border-b border-[--border] w-full">
        <div className="flex justify-between items-center w-full">
          <div>
            <h5 className="text-font14 text-[--text-color] font-normal  mb-1">
              Date
            </h5>
            <p className="text-font14 text-[--text-color] font-semibold ">
              {productData.date}
            </p>
          </div>
        </div>
      </div>
      <div className=" p-3 border-b border-[--border] w-full">
        <div className="flex justify-between items-center w-full">
          <div>
            <h5 className="text-font14 text-[--text-color] font-normal  mb-1">
              Updated Date
            </h5>
            <p className="text-font14 text-[--text-color] font-semibold ">
              01-07-2024
            </p>
          </div>
        </div>
      </div> */}
      <div className=" p-3 border-b border-[--border] w-full">
        <div className="flex justify-between items-center w-full">
          <div>
            <h5 className="text-font14 text-[--text-color] font-normal  mb-1">
              Category
            </h5>
            <p className="text-font14 text-[--text-color] font-semibold ">
              {productData.product_category?.name}
            </p>
          </div>
        </div>
      </div>
      {/* <div className=" p-3 border-b border-[--border] w-full">
        <div className="flex justify-between items-center w-full">
          <div>
            <h5 className="text-font14 text-[--text-color] font-normal  mb-1">
              Supplier Name
            </h5>
            <p className="text-font14 text-[--text-color] font-semibold ">
              Mathieu Diab
            </p>
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default ProductDetails;
