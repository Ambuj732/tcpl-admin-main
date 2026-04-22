"use client";
import React from "react";
import icon from "@/img/servicec-ion.svg";
import { RiEdit2Fill } from "react-icons/ri";
import { IoTrashSharp } from "react-icons/io5";
import { IoEye } from "react-icons/io5";
import { IoMdEyeOff } from "react-icons/io";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Globalcontext } from "@/global/GlobalContext";
import toast from "react-hot-toast";
import { handelDelete, handelToggel } from "./aipcalls/Submit";

function ServicesCard({ title, details, image, id, isdeactive, setData }: any) {
  const { setReload } = Globalcontext();

  const handelTooggel = async (
    id: any,
    isdeactive: any,
    url: any,
    key: any
  ) => {
    const toggelValue = await handelToggel({
      id: id,
      isdeactive: !isdeactive,
      url: url,
      idKey: key,
    });
    if (toggelValue) {
      if (toggelValue?.st === true) {
        toast.success(toggelValue?.msg);
        setData((prevData: any) => {
          const updatedResults = prevData?.map((item: any) =>
            item.service_id === id
              ? { ...item, is_deactive: !item.is_deactive }
              : item
          );

          return updatedResults;
          // return {
          //   ...prevData,
          //   data: {
          //     ...prevData.data,
          //     results: updatedResults,
          //   },
          // };
        });
      }
    }
  };
  const handleVisibilityToggle = async () => {
    await handelTooggel(id, isdeactive, "web_portal/service/", "service_id");
  };
  const handleDeleteClick = async () => {
    const success = await handelDelete(id, "web_portal/service/", "service_id");
    if (success?.st === true) {
      toast.success(success?.msg);
      setReload(id);
    } else {
      toast.error(`${success?.msg}`);
    }
  };
  const router = useRouter();
  return (
    <div
      className={`w-full h-auto md:h-full ${
        !isdeactive ? "bg-[--background]" : "bg-[--services]"
      } rounded-xl border border-[--border] p-5`}
    >
      <div className="relative float-end">
        <ul className="gap-[6px] flex">
          <li className="relative">
            <button
              type="button"
              className="w-[35px] h-[35px] border border-[--border] flex items-center justify-center rounded-s-md bg-[--bg-white]"
              onClick={() => router.push(`service/${id}`)}
            >
              <RiEdit2Fill className="text-[--green] text-font18 font-bold" />
            </button>
          </li>
          <li className="relative">
            <button
              type="button"
              className="w-[35px] h-[35px] border border-[--border] flex items-center justify-center bg-[--bg-white]"
              onClick={handleVisibilityToggle}
            >
              {!isdeactive ? (
                <IoEye className="text-[--green] text-font18 font-bold" />
              ) : (
                <IoMdEyeOff className="text-[--green] text-font18 font-bold" />
              )}
            </button>
          </li>
          <li className="relative">
            <button
              type="button"
              onClick={handleDeleteClick}
              className="w-[35px] h-[35px] border border-[--border] flex items-center justify-center rounded-e-md bg-[--bg-white]"
            >
              <IoTrashSharp className="text-[--green] text-font18 font-bold" />
            </button>
          </li>
        </ul>
      </div>
      <div className="w-[80px] h-[80px] bg-[--border] rounded-full mb-5 flex justify-center items-center">
        <Image src={icon} width={0} height={0} alt="" />
        {/* <Image
          src={`${image}`}
          width={100}
          height={100}
          alt=""
          className="w-[80px] h-[80px] object-cover rounded-full"
        /> */}
      </div>
      <div className="">
        <h4
          className="text-font15 font-bold poppins mb-3"
          dangerouslySetInnerHTML={{
            __html: title?.length > 28 ? title.slice(0, 28) + "..." : title,
          }}
        />

        {/* dangerouslySetInnerHTML={{ __html: product.description }}> */}
        <p
          className="text-font13 poppins font-normal text-[--text-color] leading-[22px]"
          dangerouslySetInnerHTML={{
            __html:
              details?.length > 240 ? details.slice(0, 240) + "..." : details,
          }}
        />
      </div>
    </div>
  );
}

export default ServicesCard;
