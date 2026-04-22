import { FieldArray } from "formik";
import React, { useState } from "react";
import { Controller } from "react-hook-form";
import InputIcon from "react-multi-date-picker/components/input_icon";
import TimePicker from "react-time-picker";
import "react-time-picker/dist/TimePicker.css";
import "react-clock/dist/Clock.css";
const FormInputTime = ({
  TimeLabel,
  TimeName,
  Timeplaceholder,
  control,
  errors,
  mandatory,
}: {
  TimeLabel: string;
  TimeName: string;
  Timeplaceholder: string;
  control: any;
  errors: any;
  mandatory: boolean;
}) => {
  return (
    <>
      {" "}
      <div className="w-full mb-4">
        <div className="w-full mb-1 text-left">
          <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
            {TimeLabel}
          </label>
          {mandatory && <span className="text-red-500">*</span>}
        </div>

        <Controller
          control={control}
          name={TimeName}
          render={({ field }) => (
            <input
              aria-label="Time"
              type="time"
              name=""
              onChange={(selectedTime: any) => {
                field.onChange(selectedTime || "");
              }}
              value={field.value || ""}
              className="form-control "
            />
            // <TimePicker
            //   {...FieldArray}
            //   onChange={(selectedTime: any) => {
            //     field.onChange(selectedTime);
            //   }}
            //   className="custom-input focus:ring-0 "
            //   name={TimeName}
            //   value={field.value || ""}
            // />

            // <DatePicker
            //   {...FieldArray}
            //   onChange={(selectedDate: any) => {
            //     const formattedDate = selectedDate?.format("YYYY-MM-DD") || "";
            //     field.onChange(formattedDate);
            //   }}
            //   value={field.value || ""}
            //   inputClass="custom-input focus:ring-0"
            //   name={TimeName}
            //   placeholder={Timeplaceholder}
            //   arrow={true}
            //   arrowClassName="text-[--text-color] text-font14"
            //   render={<InputIcon />}
            //   zIndex={50}
            // />
          )}
        />
        {errors[TimeName] && (
          <p className="text-red-600 text-xs capitalize text-start">
            {errors[TimeName]?.message}
          </p>
        )}
      </div>
    </>
  );
};

export default FormInputTime;
