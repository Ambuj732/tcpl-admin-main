"use client";

import {
  handleDashboard,
  handleRefreshServiceBalance,
} from "@/apiSection/dashbord/DashbordApi";
import { useEffect, useState } from "react";
import { RiRefreshFill } from "react-icons/ri";
import LoginActivity from "./LoginActivity";
import MainLoader from "@/component/loaders/MainLoader";
import DepositesTable from "./DepositesTable";
import DisputesTable from "./DisputesTable";
import ApproveRejectModal from "../depositesmanagement/deposites/ApproveRejectModal";
import ReverseTransactionDisputeModel from "../dispute/ReverseDisputeModel";
import { GiReceiveMoney } from "react-icons/gi";
import ManuallyCrDrModal from "./ManuallyCrDrModal";

function DashboardPage() {
  const [dashboard, setDashboard] = useState<any>([]);
  const [loader, setLoader] = useState(false);
  const [serviceId, setServiceId] = useState(0);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("deposits");
  const [ApproveRejectMethod, setApproveRejectMethod] = useState("");
  const [ApproveRejectToggle, setApproveRejectToggle] = useState(false);
  const [ApproveRejectPayload, setApproveRejectPayload]: any = useState({
    fr_id: 0,
    request_status: "",
    reason: "",
  });
  const [updateModal, setUpdateModal] = useState(false);
  const [item, setItem] = useState({});
  const [isReverse, setIsReverse] = useState("");
  const [manuallyCrDr, setManuallyCrDr] = useState(false);

  const getDashboardData = async () => {
    setLoading(true);
    const response = await handleDashboard();
    if (response) {
      setDashboard(response?.data?.results);
    }
    setLoading(false);
  };

  const handleRefreshService = async (provider_name: string) => {
    setLoader(true);
    const formData = new FormData();
    formData.append("provider_name", provider_name);

    const response = await handleRefreshServiceBalance({ formData });
    if (provider_name === "all") {
      getDashboardData();
    }
    if (response) {
      const updatedDashboard = dashboard?.map((item: any) => {
        if (item.provider_name === provider_name) {
          return {
            ...item,
            service_balance: response?.data?.service_balance,
          };
        }
        return item;
      });
      setDashboard(updatedDashboard);
    }
    setLoader(false);
  };

  useEffect(() => {
    getDashboardData();
  }, []);
  return (
    <>
      {ApproveRejectToggle && (
        <ApproveRejectModal
          model={ApproveRejectToggle}
          setModel={setApproveRejectToggle}
          ApproveRejectPayload={ApproveRejectPayload}
          setApproveRejectPayload={setApproveRejectPayload}
          ApproveRejectMethod={ApproveRejectMethod}
          setApproveRejectMethod={setApproveRejectMethod}
        />
      )}

      {manuallyCrDr && (
        <ManuallyCrDrModal model={manuallyCrDr} setModel={setManuallyCrDr} />
      )}

      {updateModal && (
        <ReverseTransactionDisputeModel
          modalToggle={updateModal}
          setModalToggle={setUpdateModal}
          reverseItem={item}
          isReverse={isReverse}
        />
      )}
      <div className="w-full p-2 h-full overflow-y-auto horizontal-scroll">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          <div className="col-span-full lg:col-span-3 md:col-span-2 bg-[--bg-white] border border-[--border] p-4 hover:shadow-lg">
            <div className="px-2 pb-2 flex justify-between items-center">
              <p>Service Balance</p>
              <button
                type="button"
                disabled={loader}
                className={
                  loader ? "cursor-not-allowed animate-spin" : "cursor-pointer"
                }
                onClick={() => {
                  handleRefreshService("all");
                }}
              >
                <RiRefreshFill className=" text-[--green]" size={25} />
              </button>
            </div>

            {loading ? (
              <>
                <div className="h-[315px] w-full flex items-center justify-center">
                  <MainLoader />
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 overflow-auto h-[315px] horizontal-scroll">
                  {dashboard?.map((item: any, index: any) => (
                    <>
                      <div
                        key={index}
                        className="w-full border border-[--border] rounded-lg bg-[--bg-white] "
                      >
                        <div className="w-full rounded-lg hover:shadow-2xl bg-[--bg-white] p-3  space-y-2 h-full">
                          <div className="text-font15 font-medium text-[--text-color] flex justify-between">
                            <p>{item.provider_name}</p>
                            {item?.is_balance_fetch === true && (
                              <button
                                type="button"
                                disabled={loader}
                                className={
                                  serviceId === item.provider_name && loader
                                    ? "cursor-not-allowed animate-spin"
                                    : "cursor-pointer"
                                }
                                onClick={() => {
                                  handleRefreshService(item.provider_name);
                                  setServiceId(item.provider_name);
                                }}
                              >
                                <RiRefreshFill
                                  className=" text-[--green]"
                                  size={25}
                                />
                              </button>
                            )}
                          </div>
                          <div className="flex justify-end items-center">
                            <p className="text-font15 font-medium text-[--text-color]">
                              {item.service_balance
                                ? "₹" + item.service_balance
                                : "NA"}
                            </p>
                          </div>
                        </div>{" "}
                      </div>
                    </>
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="col-span-full lg:col-span-1 space-y-2">
            <div>
              <button
                className="button !px-6 !py-2 !w-full !h-20 flex items-center justify-center gap-x-2 !rounded-none"
                type="button"
                onClick={() => {
                  setManuallyCrDr(true);
                }}
              >
                <GiReceiveMoney size={32} /> Manually Credit Debit
              </button>
            </div>
            <div className="w-full">
              <LoginActivity />
            </div>
          </div>
        </div>

        <div className="h-[500px] mb-6 pb-6">
          <div className="flex items-center w-full border border-[--border]">
            <p
              className={`text-font15 font-medium text-[--text-color] capitalize p-2 border-r border-[--border] cursor-pointer ${
                tab === "deposits" ? "bg-[--border]" : "bg-[--bg-white]"
              }`}
              onClick={() => setTab("deposits")}
            >
              deposits
            </p>
            <p
              className={`text-font15 font-medium text-[--text-color] capitalize p-2 border-r border-[--border] cursor-pointer ${
                tab === "disputes" ? "bg-[--border]" : "bg-[--bg-white]"
              }`}
              onClick={() => setTab("disputes")}
            >
              Disputes
            </p>
          </div>
          {tab === "deposits" && (
            <DepositesTable
              setApproveRejectMethod={setApproveRejectMethod}
              ApproveRejectPayload={ApproveRejectPayload}
              setApproveRejectPayload={setApproveRejectPayload}
              setApproveRejectToggle={setApproveRejectToggle}
            />
          )}
          {tab === "disputes" && (
            <DisputesTable
              setUpdateModal={setUpdateModal}
              setItem={setItem}
              setIsReverse={setIsReverse}
            />
          )}
        </div>

        {/* <TopSection />
      <div className="grid grid-cols-12 gap-x-3">
        <div className="col-span-full md:col-span-8 mb-5">
          <div className="w-full rounded-lg bg-[--bg-white] p-5 shadow-lg lg:min-h-[350px] ">
            <h3 className="text-font15 font-medium text-[--text-color] mb-5">
              Transactions
            </h3>
            <Image src={chart} width={0} height={0} alt="" className="w-full" />
          </div>
        </div>
        <div className="col-span-full md:col-span-4 mb-5">
          <div className="w-full rounded-lg bg-[--bg-white] lg:min-h-[350px] p-5 shadow-lg">
            <h3 className="text-font15 font-medium text-[--text-color] mb-5">
              Support Ticket
            </h3>
            <div className="flex justify-center w-full">
              <Image
                src={pichart}
                width={0}
                height={0}
                alt=""
                className="w-full max-w-[310px]"
              />
            </div>
          </div>
        </div>
      </div>
      <TransactionTable /> */}
      </div>
    </>
  );
}

export default DashboardPage;
