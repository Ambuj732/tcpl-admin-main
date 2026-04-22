"use client";
import {
  handle2faGetData,
  handle2faReGenerate,
} from "@/apiSection/utility/2faAips";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import ChangeQrModal from "./ChangeQrModal";

const TwoFA = () => {
  const [qrData, setQrData] = useState<any>({});
  const [openModal, setOpenModal] = useState(false);
  const [reGenerateData, setReGenerateData] = useState({});
  const [reloadApi, setReloadApi] = useState("");
  const [loader, setLoader] = useState(true);
  const [totpSecrets, setTotpSecrets] = useState("");

  const getQrData = async () => {
    setLoader(true);
    const result = await handle2faGetData("web_portal/fetch/auth-code/");
    setQrData(result);
    setLoader(false);
  };

  const handleReGenerate = async () => {
    const formData = new FormData();
    formData.append("re_generate", "true");

    const result = await handle2faReGenerate(
      "web_portal/auth/user-authenticate/",
      formData,
    );
    if (result?.st === true) {
      setTotpSecrets(result?.data?.totp_secret);
      setOpenModal(true);
      setReGenerateData(result);
    }
  };

  useEffect(() => {
    getQrData();
  }, [reloadApi]);

  return (
    <>
      {openModal && (
        <ChangeQrModal
          qrData={reGenerateData}
          openModal={openModal}
          totpSecret={totpSecrets}
          setOpenModal={setOpenModal}
          setReloadApi={setReloadApi}
        />
      )}

      <Maincontent>
        <Breadcurm
          title="2FA Setup"
          mainlink="Utility / "
          thirdlink="2FA Setup"
        />
        <div className="w-full h-[calc(100vh-160px)]">
          {loader ? (
            <>
              <div className="flex items-center justify-start p-4">
                <div className="flex flex-col items-center gap-2">
                  <p>Loading...</p>
                </div>
              </div>
            </>
          ) : qrData?.st === true ? (
            <>
              <div className="flex items-center justify-start p-4">
                <div className="flex flex-col items-center gap-2">
                  <p>{qrData?.data?.totp_label}</p>
                  <Image
                    src={qrData?.data?.image_url}
                    alt="qr code"
                    width={200}
                    height={200}
                    className="border-[--border] border"
                  />
                  <p className="text-[--text-color] text-font18 font-semibold ">
                    {qrData?.msg}
                  </p>
                  <button
                    type="button"
                    className="button w-fit"
                    onClick={handleReGenerate}
                  >
                    re-generate Qr
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-start p-4">
                <div className="flex flex-col items-center gap-2">
                  <p className="text-[--text-color] text-font18">
                    {qrData?.msg}
                  </p>
                  <button
                    type="button"
                    className="button"
                    onClick={handleReGenerate}
                  >
                    create Qr
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </Maincontent>
    </>
  );
};

export default TwoFA;
