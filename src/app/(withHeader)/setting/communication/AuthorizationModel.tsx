import { Button } from "@/component/Buttons/Button";
import EscapeKey from "@/component/Buttons/EscapeKey";
import Model from "@/component/Model";
import React, { useEffect } from "react";

function AuthorizationModel({ model, setModel }: any) {
  const handleClose = () => {
    setModel(false);
  };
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
      modeltitle="change Authorization Code "
      model={model}
      setModel={setModel}
    >
      <form>
        <div className="p-4">
          <div className="w-full mb-4">
            <div className="w-full mb-1 text-left">
              <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                Authorization Code
              </label>
            </div>

            <input
              type="text"
              placeholder="Authorization Code"
              name="title"
              className="form-control"
            />
          </div>
          <div className="w-full mb-4">
            <p className="text-font14 font-normal text-[--text-color]">
              Code will receive on admin no.
            </p>
          </div>
          <div className="flex justify-between items-center gap-x-3">
            <Button />
          </div>
        </div>
      </form>
    </Model>
  );
}

export default AuthorizationModel;
