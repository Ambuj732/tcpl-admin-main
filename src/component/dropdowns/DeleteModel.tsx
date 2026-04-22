import Image from "next/image";
import React, { useState } from "react";
import alertimg from "@/img/alertimg.jpg";
import { handelDelete } from "../aipcalls/Submit";
import toast from "react-hot-toast";
import { Globalcontext } from "@/global/GlobalContext";
import DeleteAlertModel from "./DeleteAlertModel";

function DeleteModel({
  deleteModel,
  setDeleteModel,
  id,
  deleteUrl,
  idKey,
}: {
  deleteModel: boolean;
  setDeleteModel: any;
  id: number;
  deleteUrl: string;
  idKey: string;
}) {
  const [deleteMessage, setDeleteMessage] = useState("");
  const [deleteAlertModel, setDeleteAlertModel] = useState(false);
  const { setReload } = Globalcontext();

  const handleDeleteClick = async () => {
    const success = await handelDelete(id, deleteUrl, idKey);
    if (success?.st === true) {
      toast.success(success?.msg);
      setDeleteModel(!deleteModel);
      setReload(success);
    } else if (success?.st === "fail") {
      // toast.error(`${success?.msg}`);
      setDeleteModel(!deleteModel);
      setDeleteAlertModel(true);
      setDeleteMessage(success?.msg);
    } else {
      toast.error(`${success?.msg}`);
    }
  };

  return (
    <>
      <DeleteAlertModel
        deleteAlertModel={deleteAlertModel}
        setDeleteAlertModel={setDeleteAlertModel}
        deleteMessage={deleteMessage}
      />
      {deleteModel && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative p-4 w-full max-w-[540px] max-h-full">
            <div className="relative bg-[--bg-white] rounded-md shadow ">
              <div className="p-6">
                <div className="w-full mx-auto text-center mb-4">
                  <Image
                    src={alertimg}
                    width={0}
                    height={0}
                    alt=""
                    className="text-center max-w-[300px] mx-auto w-full"
                  />
                  <h5 className="text-[--text-color] text-font18 font-semibold mb-2 uppercase ">
                    confirm delete: this will be permanently deleted
                  </h5>
                  <p className="text-[--text-color] text-center text-font17 font-medium capitalize">
                    do you want to proceed?
                  </p>
                </div>
                <div className="flex justify-center items-center gap-x-3">
                  <button
                    type="button"
                    className="button !px-6"
                    onClick={() => setDeleteModel(!deleteModel)}
                  >
                    cancel
                  </button>
                  <button
                    type="button"
                    className="button !px-6"
                    onClick={() => handleDeleteClick()}
                  >
                    delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DeleteModel;
