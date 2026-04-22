import Breadcurm from "@/component/Breadcurm";
import Sorting from "@/component/sorting/shorting";
import React, { useState } from "react";
import { IoCloseCircleOutline, IoCloseCircleSharp } from "react-icons/io5";

function Categories({
  filter,
  setFilter,
  categoryData,
  categoryId,
  setCategoryId,
}: {
  filter: boolean;
  setFilter: any;
  categoryData: any;
  categoryId: number;
  setCategoryId: any;
}) {
  return (
    <>
      <div className="border-e border-[--border] fixed top-0 left-0 bg-[--white] md:relative max-w-[250px] xl:max-w-full h-full w-full p-3 z-[1]">
        <div className="w-full">
          <div className="justify-end flex w-full xl:hidden">
            <button
              type="button"
              onClick={() => {
                setFilter(!filter);
              }}
            >
              <IoCloseCircleSharp className="size-6 text-[--green]" />
            </button>
          </div>

          <p className="text-[--text-color] text-font14 font-semibold mb-3">
            Product Categories
          </p>
          <button
            type="button"
            onClick={() => setCategoryId(0)}
            className={` px-4 py-2 text-left text-font14 uppercase text-[--green] w-full rounded-md mb-2 ${
              categoryId === 0
                ? "bg-[--background] text-[--green] font-semibold"
                : "font-medium text-[--text-color]"
            }`}
          >
            All Product
          </button>
          <ul className="">
            {categoryData?.data?.results?.map((item: any, index: number) => (
              <li
                className={`px-3 py-2 text-left text-font14 capitalize text-[--green] w-full rounded-md mb-1 ${
                  categoryId === item.product_category_id
                    ? "bg-[--background] text-[--green] font-semibold"
                    : "font-normal text-[--text-color]"
                }`}
                key={item.product_category_id}
                onClick={() => setCategoryId(item.product_category_id)}
              >
                <label>{item.category_name}</label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Categories;
