"use client";
import axios from "axios";
import React, { useCallback, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ApiBaseUrl } from "../Base_url/ApiBaseUrl";
import { Globalcontext } from "@/global/GlobalContext";
import { getToken } from "@/component/aipcalls/Submit";

const useGetDataSelect = ({
  url,
  payload,
  refresh,
  serarchvalue,
}: {
  url: string;
  payload?: any;
  serarchvalue?: any;
  refresh?: any;
}) => {
  const [data, setData] = useState([]);
  const { reload, setLoading } = Globalcontext();
  const [accesstoken, setAccesstoken] = useState("");

  useEffect(() => {
    async function fetchToken() {
      const token: any = await getToken();
      if (token) {
        setAccesstoken(token);
      }
    }
    fetchToken();
  }, []);

  const getdata = useCallback(async () => {
    setLoading(true);
    try {
      let result = await axios.post(ApiBaseUrl + url, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accesstoken}`,
          // Authorization: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzE5OTg5NTAwLCJpYXQiOjE3MTk5MDMxMDAsImp0aSI6IjBlYTY2NjA4Yzc0NjQ4Yzk4NTNhNTk5NjI3NGM2YTVhIiwidXNlcl9pZCI6Mn0.FLnBkNGEg-vzbcjnMxji6XY9n_xeLMcNNVrwW_LoGYw`,
        },
      });
      if (result) {
        setLoading(false);
        setData(result?.data);
      }
    } catch (error) {
      toast.error("Something Went Wrong get");
    }
  }, [accesstoken, payload, serarchvalue]);

  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      if (accesstoken != "" && serarchvalue) {
        getdata();
      }
    }, 500);
    return () => {
      clearTimeout(debounceTimeout);
    };

    // setTimeout(() => {
    //   getdata();
    // }, 400);
  }, [accesstoken, serarchvalue]);

  useEffect(() => {
    if (accesstoken != "" && !serarchvalue) {
      getdata();
    }
  }, [accesstoken, refresh, reload, serarchvalue]);

  return { data, setData };
};

export default useGetDataSelect;
