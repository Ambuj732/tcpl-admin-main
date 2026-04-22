"use client";
import { getToken, handleBackToLogin } from "@/component/aipcalls/Submit";
import { Globalcontext } from "@/global/GlobalContext";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { ApiBaseUrl } from "../Base_url/ApiBaseUrl";

const useGetData = ({
  url,
  payload,
  refresh,
  re_refresh,
  serarchvalue,
}: {
  url: string;
  payload?: {};
  re_refresh?: number | string;
  serarchvalue?: string;
  refresh?: any;
}) => {
  const [data, setData] = useState([]);
  const { reload } = Globalcontext();
  const [accesstoken, setAccesstoken] = useState("");
  const [tableLoader, setTableLoader] = useState(true);

  useEffect(() => {
    async function fetchToken() {
      const token: string | undefined = await getToken();
      if (token) {
        setAccesstoken(token);
      }
    }
    fetchToken();
  }, []);

  const getdata = useCallback(async () => {
    setTableLoader(true);

    try {
      let result = await axios.post(ApiBaseUrl + url, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accesstoken}`,
        },
      });
      if (result) {
        setData(result.data);
      }
    } catch (error: any) {
      if (error?.response?.data?.code === "token_not_valid") {
        handleBackToLogin();
      }
    } finally {
      setTableLoader(false);
    }
  }, [accesstoken, payload, serarchvalue]);

  useEffect(() => {
    if (accesstoken != "") getdata();
  }, [accesstoken, refresh, reload, serarchvalue, re_refresh]);

  return { data, setData, tableLoader };
};

export default useGetData;
