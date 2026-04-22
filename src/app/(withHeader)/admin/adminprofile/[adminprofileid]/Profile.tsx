import Image from "next/image";
import React, { useState } from "react";
import profileImage from "@/img/profileImage.avif";
import AcceptRejectForm from "./AcceptRejectForm";
import { useParams } from "next/navigation";
import BlockUnblockModel from "./BlockUnblockModel";
import { handleSessionBypassApi } from "@/apiSection/admin/AdminApi";
import { useRouter } from "next/navigation";

function Profile({ adminProfileData }: { adminProfileData: any }) {
  const params = useParams();
  const router = useRouter();

  const [blockModel, setBlockModel] = useState(false);
  const [acceptModel, setAcceptModel] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(false);

  const handleSessionBypass = async () => {
    const formData = new FormData();
    formData.append("admin_id", adminProfileData?.data?.admin?.admin_id);
    setSessionLoading(true);
    const result = await handleSessionBypassApi(formData);

    if (result?.status === "success") {
      // window.open(
      //   `http://localhost:3000/login/?token=${result?.data?.access_token}`,
      //   "_blank"
      // );
      window.open(
        `https://${result?.data?.admin_url}/admin-home/?token=${result?.data?.access_token}`,
        // `http://localhost:3001/admin-home/?token=${result?.data?.access_token}`,
        "_blank"
      );
      // window.open(
      //   `https://${result?.data?.admin_url}/login/?token=${result?.data?.access_token}`,
      //   "_blank"
      // );
    }

    setSessionLoading(false);
  };

  return (
    <>
      <BlockUnblockModel
        blockModel={blockModel}
        setBlockModel={setBlockModel}
        bolckUrl="control_panel/SaAdmin/"
        idKey="admin_id"
        id={Number(params.adminprofileid)}
        blockBtn={adminProfileData?.data?.admin?.status === "Active"}
      />
      <AcceptRejectForm
        acceptModel={acceptModel}
        setAcceptModel={setAcceptModel}
      />
      <div className="w-full relative bg-cover breadcurm h-auto ">
        <div className="px-5 py-4 w-full block md:flex justify-between">
          <div className="w-full">
            <div className="flex gap-x-4">
              <button
                type="button"
                className="button"
                onClick={handleSessionBypass}
              >
                {sessionLoading ? "Loading..." : "Login"}
              </button>
              {adminProfileData?.data?.admin?.admin_status === "PENDING" && (
                <button
                  type="button"
                  className="button"
                  onClick={() => setAcceptModel(true)}
                >
                  {adminProfileData?.data?.admin?.admin_status}
                </button>
              )}
              <button
                type="button"
                className="button"
                onClick={() => setBlockModel(true)}
              >
                {adminProfileData?.data?.admin?.status === "Active"
                  ? "Block"
                  : "Unblock"}
              </button>
            </div>
            <div className="align-bottom relative md:absolute bottom-0 md:mt-0 mt-5 md:bottom-5">
              <h4 className="text-[--bg-white] text-font18 font-medium mb-0 uppercase">
                {adminProfileData?.data?.admin?.name}
              </h4>
              <label className="text-[--bg-white] text-font13 font-normal">
                {adminProfileData?.data?.admin?.email}
              </label>
            </div>
          </div>
          <div className="w-full justify-end hidden md:flex">
            <div className="z-[1] max-w-[140px] h-[140px] w-full p-1 bg-[--bg-white] shadow-2xl rounded-md">
              <Image
                src={
                  adminProfileData?.data?.admin?.profile_image || profileImage
                }
                width={3000}
                height={0}
                quality={100}
                alt="profile_image"
                className="bg-cover max-w-[130px] h-[130px]"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="h-[calc(100%-290px)] overflow-auto horizontal-scroll w-full">
        <div className=" w-full">
          <div className=" h-full  block md:flex w-full">
            <div className="w-full md:w-[50%] border border-[--border] md:border-e border-e-0 border-s-0 p-4 md:p-6">
              <h4 className="text-[--text-color] text-font18 md:text-font20 font-semibold mb-4">
                Admin Information
              </h4>
              <ul>
                {[
                  { label: "Name", value: adminProfileData?.data?.admin?.name },
                  {
                    label: "Contact Number",
                    value: adminProfileData?.data?.admin?.contact_no,
                  },
                  {
                    label: "Email",
                    value: adminProfileData?.data?.admin?.email,
                  },
                  {
                    label: "role name",
                    value: adminProfileData?.data?.admin?.role_name,
                  },
                ].map((item, index) => (
                  <li className="mb-4 w-full" key={index}>
                    <p className="text-[--text-color] text-font14 font-normal capitalize">
                      {item.label}
                    </p>
                    <h5 className="text-[--text-color] text-font15 lg:text-font18 font-medium capitalize">
                      {item.value || <span>--</span>}
                    </h5>
                  </li>
                ))}

                {/* <li className="mb-4 w-full">
                <p className="text-[--text-color] text-font14 font-normal ">
                  Name
                </p>
                <h5 className="text-[--text-color] text-font15 lg:text-font18 font-medium">
                  {adminProfileData?.datad?.name}
                </h5>
              </li>
              <li className="mb-4 w-full">
                <p className="text-[--text-color] text-font14 font-normal ">
                  Contact Number
                </p>
                <h5 className="text-[--text-color] text-font15 lg:text-font18 font-medium">
                  +91 895 958 5689, +91 965 458 2215
                </h5>
              </li>
              <li className="mb-4 w-full">
                <p className="text-[--text-color] text-font14 font-normal ">
                  Email ID
                </p>
                <h5 className="text-[--text-color] text-font15 lg:text-font18 font-medium">
                  Abc@gmail.com
                </h5>
              </li>
              <li className="mb-4 w-full">
                <p className="text-[--text-color] text-font14 font-normal ">
                  Role name
                </p>
                <h5 className="text-[--text-color] text-font15 lg:text-font18 font-medium">
                  Admin
                </h5>
              </li> */}
              </ul>
            </div>
            <div className="w-full md:w-[50%] border border-[--border] border-e-0 border-s-0 p-4 md:p-6">
              <h4 className="text-[--text-color] text-font18 md:text-font20 font-semibold mb-4">
                Company Information
              </h4>
              <ul>
                {[
                  {
                    label: "company name",
                    value: adminProfileData?.data?.admin?.company_name,
                  },
                  {
                    label: "Address",
                    value: adminProfileData?.data?.admin?.contact_no,
                  },
                  {
                    label: "GST Number",
                    value: adminProfileData?.data?.admin?.gst_number,
                  },
                  {
                    label: "GST type",
                    value: adminProfileData?.data?.admin?.gst_type,
                  },
                ].map((item, index) => (
                  <li className="mb-4 w-full" key={index}>
                    <p className="text-[--text-color] text-font14 font-normal capitalize">
                      {item.label}
                    </p>
                    <h5 className="text-[--text-color] text-font15 lg:text-font18 font-medium capitalize">
                      {item.value}
                    </h5>
                  </li>
                ))}
                {/* <li className="mb-4 w-full">
                <p className="text-[--text-color] text-font14 font-normal ">
                  Company Name
                </p>
                <h5 className="text-[--text-color] text-font15 lg:text-font18 font-medium">
                  ABC Info.co
                </h5>
              </li>
              <li className="mb-4 w-full">
                <p className="text-[--text-color] text-font14 font-normal ">
                  Address
                </p>
                <h5 className="text-[--text-color] text-font15  lg:text-font18 font-medium">
                  132, My Street, Udhna, surat, Gujarat 394210
                </h5>
              </li>
              <li className="mb-4 w-full">
                <p className="text-[--text-color] text-font14 font-normal ">
                  GST Number
                </p>
                <h5 className="text-[--text-color] text-font15 lg:text-font18 font-medium">
                  29AAAAP0267H1ZK
                </h5>
              </li>
              <li className="mb-4 w-full">
                <p className="text-[--text-color] text-font14 font-normal ">
                  GST type
                </p>
                <h5 className="text-[--text-color] text-font15  lg:text-font18 font-medium">
                  Regulars
                </h5>
              </li> */}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;
