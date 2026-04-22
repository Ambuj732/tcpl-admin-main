"use client";
import axios from "axios";
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import toast from "react-hot-toast";
import { ApiBaseUrl } from "../Base_url/ApiBaseUrl";
import { Globalcontext } from "@/global/GlobalContext";
import { getToken } from "@/component/aipcalls/Submit";

const useGetDataByID = ({
  url,
  payload,
  refresh,
}: {
  url: string;
  payload?: any;
  refresh?: any;
}) => {
  const [data, setData] = useState([]);
  const { reload } = Globalcontext();
  const [accesstoken, setAccesstoken] = useState("");
  const [Loading, setTableLoader] = useState(true);

  const getdata = useCallback(async () => {
    setTableLoader(true);
    try {
      const existingObj = {
        ...payload,
      };

      let result = await axios.post(ApiBaseUrl + url, existingObj, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accesstoken}`,
          // Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzE5OTg5NTAwLCJpYXQiOjE3MTk5MDMxMDAsImp0aSI6IjBlYTY2NjA4Yzc0NjQ4Yzk4NTNhNTk5NjI3NGM2YTVhIiwidXNlcl9pZCI6Mn0.FLnBkNGEg-vzbcjnMxji6XY9n_xeLMcNNVrwW_LoGYw`,
        },
      });
      // if (result?.data?.status === "success") {
      setData(result?.data?.data?.results);
      // }
    } catch (error: any) {
      toast.error("Something Went Wrong get");
    } finally {
      setTableLoader(false);
    }
  }, [accesstoken, reload]);

  useEffect(() => {
    async function fetchToken() {
      const token: any = await getToken();
      if (token) {
        setAccesstoken(token);
      }
    }
    fetchToken();
  }, []);

  useEffect(() => {
    if (accesstoken != "") {
      getdata();
    }
  }, [accesstoken, refresh, reload]);

  return useMemo(
    () => ({
      data,
      Loading,
      setData,
    }),
    [data]
  );
};

export default useGetDataByID;
