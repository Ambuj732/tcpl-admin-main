"use client";
import { createContext, useContext, useMemo, useState } from "react";

const Globalvaluecontext = createContext();

export function Globalcontext() {
  return useContext(Globalvaluecontext);
}
// setMobileSidebar(!mobileSidebar)
export default function GlobalcontextProvider({ children }) {
  const [reload, setReload] = useState("");
  const [loading, setLoading] = useState(true);
  const [salesMoItem, setSalesMoItem] = useState([]);
  const [searchItem, setSearchItem] = useState([]);
  const [hide, setHide] = useState(true);
  const [searchedId, setSearchedId] = useState();
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [sort, setSort] = useState("");
  const [docType, setDocType] = useState({});
  const [selectedDoc, setSelectedDoc] = useState([]);
  const [isPanVerifed, setIsPanVerifed] = useState({});
  const [isGSTVerifed, setIsGSTVerifed] = useState({});

  const value = useMemo(
    () => ({
      reload,
      setReload,
      setLoading: setLoading,
      loading: loading,
      setSalesMoItem,
      salesMoItem,
      setHide: setHide,
      hide: hide,
      setSearchItem: setSearchItem,
      searchItem: searchItem,
      setSearchedId: setSearchedId,
      searchedId: searchedId,
      setMobileSidebar: setMobileSidebar,
      mobileSidebar: mobileSidebar,
      setSort: setSort,
      sort: sort,
      setDocType: setDocType,
      docType: docType,
      setSelectedDoc: setSelectedDoc,
      selectedDoc: selectedDoc,
      setIsPanVerifed: setIsPanVerifed,
      isPanVerifed: isPanVerifed,
      setIsGSTVerifed: setIsGSTVerifed,
      isGSTVerifed: isGSTVerifed,
    }),
    [
      reload,
      loading,
      salesMoItem,
      hide,
      searchItem,
      searchedId,
      mobileSidebar,
      sort,
      docType,
      selectedDoc,
      isPanVerifed,
      isGSTVerifed,
    ]
  );

  return (
    <Globalvaluecontext.Provider value={value}>
      {children}
    </Globalvaluecontext.Provider>
  );
}
