import { FieldArray } from "formik";
import React from "react";
import { Controller } from "react-hook-form";
import DatePicker from "react-multi-date-picker";
import InputIcon from "react-multi-date-picker/components/input_icon";

const FrominputDate = ({
  dateLabel,
  dateName,
  dateplaceholder,
  control,
  errors,
  mandatory,
  maxdate,
  mindate,
}: {
  dateLabel: string;
  dateName: string;
  dateplaceholder: string;
  control: any;
  errors: any;
  mandatory: boolean;
  maxdate?: any;
  mindate?: any;
}) => {
  return (
    <div>
      <div className="w-full mb-4">
        <div className="w-full mb-1 text-left">
          <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
            {dateLabel}
          </label>
          {mandatory && <span className="text-red-500">*</span>}
        </div>

        <Controller
          control={control}
          name={dateName}
          render={({ field }) => (
            <DatePicker
              {...FieldArray}
              onChange={(selectedDate: any) => {
                const formattedDate = selectedDate?.format("YYYY-MM-DD") || "";
                field.onChange(formattedDate);
              }}
              value={field.value || ""}
              inputClass="custom-input focus:ring-0"
              name={dateName}
              placeholder={dateplaceholder}
              maxDate={maxdate}
              minDate={mindate}
              arrow={true}
              arrowClassName="text-[--text-color] text-font14"
              render={<InputIcon />}
              zIndex={50}
            />
          )}
        />
        {errors[dateName] && (
          <p className="text-red-600 text-xs capitalize text-start">
            {errors[dateName]?.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default FrominputDate;
