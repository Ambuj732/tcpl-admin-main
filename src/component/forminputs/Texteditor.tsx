"use client";
import React, { useState } from "react";
import "react-quill/dist/quill.snow.css";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";
function Texteditor({ style, setValue, value }: any) {
  // const [value, setValue] = useState("");
  return (
    <ReactQuill
      theme="snow"
      value={value}
      onChange={(e: any) => {
        setValue(e);
      }}
      className=" h-[calc(100%-94px)]"
      placeholder="Enter your title here"
    />
  );
}

export default Texteditor;
