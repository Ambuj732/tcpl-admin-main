import React, { useEffect } from "react";
import Model from "@/component/Model";
import Image from "next/image";
import alertimg from "@/img/alertimg.jpg";
import { Globalcontext } from "@/global/GlobalContext";
import toast from "react-hot-toast";
import { handleRejectBooking } from "@/apiSection/admin/AdminApi";
import EscapeKey from "@/component/Buttons/EscapeKey";

const RejetModal = ({ doId, modal, setModal }: any) => {
  const { setReload } = Globalcontext();

  const handleReject = async () => {
    const formData = new FormData();
    formData.append("order_status", "REJECTED");
    formData.append("do_id", doId);

    const response = await handleRejectBooking(formData);
    if (response?.status === "success") {
      toast.success(response?.message);
      setModal(false);
      setReload(response);
    } else {
      toast.error(response?.message || "couldn't reject booking.");
    }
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
  const handleClose = () => {
    setModal(false);
  };
  return (
    <Model modeltitle="reject modal" model={modal}>
      <div className="p-4">
        <div className="w-full mx-auto text-center mb-4">
          <Image
            src={alertimg}
            width={0}
            height={0}
            alt=""
            className="text-center max-w-[300px] mx-auto w-full"
          />
          <p className="text-[--text-color] text-center text-font17 font-medium capitalize">
            Are you sure you want to reject this booking?
          </p>
        </div>
        <div className="flex justify-center gap-2">
          <button onClick={() => setModal(false)} className="button !px-6">
            Cancel
          </button>
          <button onClick={handleReject} className="button !px-6">
            Reject
          </button>
        </div>
      </div>
    </Model>
  );
};

export default RejetModal;
