"use client";
import React, { useState } from "react";
import "react-quill/dist/quill.snow.css";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";
import { Controller } from "react-hook-form";
function FormTextEditor({
  style,
  errors,
  editorLabel,
  editorName,
  control,
  mandatory,
}: {
  style: string;
  errors: any;
  editorLabel: string;
  editorName: string;
  control: any;
  mandatory: boolean;
}) {
  // const [value, setValue] = useState("");
  return (
    <>
      <div className="w-full mb-4 relative">
        <div className="w-full text-left">
          <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
            {editorLabel}
          </label>{" "}
          {mandatory && <span className="text-red-500">*</span>}
        </div>
        <Controller
          name={editorName}
          control={control}
          render={({ field }) => (
            <>
              <ReactQuill
                {...field}
                theme="snow"
                value={field.value}
                onChange={(e) => field.onChange(e)}
                className={style}
                placeholder="Enter your title here"
              />
            </>
          )}
        />
        {errors[editorName] && (
          <p className="text-red-600 text-xs capitalize text-start">
            {errors[editorName]?.message}
          </p>
        )}{" "}
      </div>
    </>
  );
}

export default FormTextEditor;
