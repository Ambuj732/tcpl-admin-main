"use client";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import moment from "moment";
import MainLoader from "@/component/loaders/MainLoader";
import { getDashboardLogindata } from "@/apiSection/dashbord/GetDashboardApis";
import NoData from "@/component/nodata/NoData";

const LoginActivity = () => {
  const [loginActivityData, setLoginActivityData] = useState([]);
  const [loading, setLoading] = useState(false);

  const getLoginActivityData = async () => {
    setLoading(true);
    const res = await getDashboardLogindata();

    if (res?.st) {
      setLoginActivityData(res?.data?.results);
      setLoading(false);
    } else {
      toast.error(res?.msg);
      setLoading(false);
    }
  };

  useEffect(() => {
    getLoginActivityData();
  }, []);
  return (
    <>
      <div className="w-full p-2 sm:p-4 border border-[--border] ">
        <div className="w-full">
          <div className="sticky top-0 py-2 bg-white">
            <p className="text-base sm:text-lg font-bold text-[--dark-blue]">
              Login Activites
            </p>
          </div>
          <div className="h-[315px] overflow-auto horizontal-scroll">
            {loading ? (
              <div className="w-full h-[315px] flex justify-center items-center">
                <MainLoader />
              </div>
            ) : (
              <>
                {loginActivityData?.length > 0 ? (
                  loginActivityData
                    .slice(0, 10)
                    ?.map(
                      (
                        el: { created_at: string; ip_address: string },
                        index: number
                      ) => {
                        return (
                          <div
                            className="w-full p-1 flex flex-col gap-1 border-b border-[--border]"
                            key={index}
                          >
                            <p className="font-semibold text-sm sm:text-base text-[--dark-blue]">
                              Logged In IP :&nbsp;{el.ip_address ?? "-"}
                            </p>
                            <p className="text-xs sm:text-sm text-[--text-color]">
                              Login Time :&nbsp;
                              {moment(el?.created_at).format(
                                "DD-MM-YYYY hh:mm A"
                              )}
                            </p>
                          </div>
                        );
                      }
                    )
                ) : (
                  <div className="flex items-center justify-center h-[315px]">
                    <NoData />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginActivity;
