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

const useGetDataWithPage = ({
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
  const { reload } = Globalcontext();
  const [accesstoken, setAccesstoken] = useState("");
  const [tableLoader, setTableLoader] = useState(true);
  const [page_size, setPage_size] = useState(20);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [tableSearch, setTableSearch] = useState("");
  const [dataSize, setDataSize] = useState(0);
  const [Loading, setLoading] = useState(false);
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
    setTableLoader(true);
    setLoading(true);
    try {
      const existingObj = {
        page_number: pageNumber,
        page_size: page_size,
        ...(tableSearch && { search: tableSearch }),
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
      setDataSize(result?.data?.data?.results?.length);
      setTotalPages(result?.data?.data?.total_pages);
      setTotalItems(result?.data?.data?.total_items);
      // }
    } catch (error: any) {
      toast.error("Something Went Wrong get");
    } finally {
      setTableLoader(false);
      setLoading(false);
    }
  }, [
    accesstoken,
    payload,
    refresh,
    serarchvalue,
    tableSearch,
    pageNumber,
    page_size,
  ]);

  // debouncing functionality
  useEffect(() => {
    const handler = setTimeout(() => {
      if (accesstoken != "" && (tableSearch || serarchvalue)) {
        getdata();
      }
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [accesstoken, tableSearch, serarchvalue]);

  useEffect(() => {
    if (accesstoken != "" && !tableSearch && !serarchvalue) {
      getdata();
    }
  }, [
    accesstoken,
    refresh,
    reload,
    page_size,
    pageNumber,
    tableSearch,
    serarchvalue,
  ]);

  return useMemo(
    () => ({
      tableLoader,
      Loading,
      data,
      setData,
      tableSearch,
      setTableSearch,
      dataSize,
      page_size,
      setPage_size,
      totalPages,
      totalItems,
      pageNumber,
      setPageNumber,
    }),
    [data, tableLoader, dataSize, totalPages, totalItems, pageNumber]
  );
};

export default useGetDataWithPage;
