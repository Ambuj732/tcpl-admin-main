import React, { useEffect, useState } from "react";
import Model from "../../../../component/Model";
import { Button } from "../../../../component/Buttons/Button";
import useGetData from "@/lib/hooks/useGetData";
import FormInputText from "@/component/forminputs/FormInputText";
import { SubmitHandler, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { handleApproveBooking } from "@/apiSection/admin/AdminApi";
import toast from "react-hot-toast";
import { Globalcontext } from "@/global/GlobalContext";
import EscapeKey from "@/component/Buttons/EscapeKey";

const ApproveBooking = yup.object().shape({
  tracking_id: yup.string().required("tracking id is required"),
  courier_name: yup.string().required("courier name is required"),
});

type Inputs = yup.InferType<typeof ApproveBooking>;

const ApproveModal = ({ modal, setModal, product_id, doId }: any) => {
  const [search, setSearch] = useState("");
  const [selectedSerials, setSelectedSerials]: any = useState([]);
  const { setReload } = Globalcontext();

  const { data: category, tableLoader }: any = useGetData({
    url: "control_panel/device-serial-number/",
    payload: {
      page_size: 20,
      page_number: 1,
      search: search.trim(),
      is_assiged: true,
      product_id: product_id,
    },
    serarchvalue: search,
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
    resolver: yupResolver(ApproveBooking),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const formData = new FormData();
    formData.append("trecking_id", data.tracking_id);
    formData.append("courier_name", data.courier_name as string);
    formData.append("serial_numbers", selectedSerials.join(","));
    formData.append("order_status", "APPROVED");
    formData.append("do_id", doId);

    const response = await handleApproveBooking(formData);
    if (response?.status === "success") {
      toast.success(response?.message);
      setModal(false);
      reset();
      setReload(response);
    } else {
      toast.error(response?.message || "couldn't approve booking.");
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
      <Model modeltitle="Approve Booking" model={modal}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="p-4 space-y-2">
            <div className="flex flex-col gap-2 border border-[--border] p-2 max-h-[200px] overflow-auto">
              {category?.data?.results?.length > 0 ? (
                category?.data?.results?.map((item: any, index: number) => (
                  <div key={index} className="flex gap-2 items-center">
                    <input
                      id="default-checkbox"
                      type="checkbox"
                      value=""
                      className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedSerials((prev: any) => [
                            ...prev,
                            item?.serial_number,
                          ]);
                        } else {
                          setSelectedSerials((prev: any) =>
                            prev.filter(
                              (serial: any) => serial !== item?.serial_number
                            )
                          );
                        }
                      }}
                    />
                    <p>{item?.serial_number}</p>
                  </div>
                ))
              ) : (
                <p>No Serial Number Found</p>
              )}
            </div>

            {selectedSerials.length > 0 && (
              <>
                {" "}
                <FormInputText
                  inputLable="tracking id"
                  inputname="tracking_id"
                  inputplaceholder="tracking id"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />
                <FormInputText
                  inputLable="courier name"
                  inputname="courier_name"
                  inputplaceholder="courier name"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />
              </>
            )}

            <div className="flex justify-end gap-2">
              <Button
                isSubmitting={isSubmitting}
                clearValue="close"
                handleClear={() => setModal(false)}
              />
            </div>
          </div>
        </form>
      </Model>
    </>
  );
};

export default ApproveModal;
