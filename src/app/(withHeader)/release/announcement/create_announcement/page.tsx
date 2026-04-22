"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Texteditor from "@/component/forminputs/Texteditor";
import React, { useState } from "react";
import ImageUploader from "@/app/(withHeader)/admin/create_admin/ImageUploader";
import FormInputText from "@/component/forminputs/FormInputText";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import FrominputDate from "@/component/forminputs/ForminputDate";
import FormInputTime from "@/component/forminputs/FormInputTime";
import { ReleaseSchema } from "@/component/validation/schema/releaseSchema";
import FormTextEditor from "@/component/forminputs/FormTextEditor";

type Inputs = yup.InferType<typeof ReleaseSchema>;
function Page() {
  const {
    setValue,
    register,
    handleSubmit,
    reset,
    getValues,
    control,
    trigger,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(ReleaseSchema),
  });

  return (
    <>
      <Maincontent>
        <Breadcurm
          title="Add Announcement"
          mainlink="Masters / announcement /"
          thirdlink=" create_announcement"
          submitbtn="Submit"
          clearbtn="Cancel"
        />
        <div className=" py-4 w-full overflow-auto h-full pb-[50px] horizontal-scroll ">
          <div className="px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-4">
              <div className="w-full  col-span-2">
                {/* <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Title
                </label>
              </div>

              <input
                type="text"
                placeholder="Title"
                name="title"
                className="form-control"
              /> */}
                <FormInputText
                  inputLable="Title"
                  inputname="title"
                  inputplaceholder="enter titel"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />
              </div>
              <FormInputSelect
                selectLabel="Announcement Type"
                options={[{ label: "select", value: "select" }]}
                // register={""}
                name="announcement_type"
                setSelectSearchValue={""}
                errors={errors}
                control={control}
                mandatory={true}
              />

              {/* <div className="w-full mb-4">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Date
                </label>
              </div>

              <DatePicker
                inputClass="custom-input focus:ring-0 "
                arrow={true}
                arrowClassName="text-[--text-color] text-font14"
                render={<InputIcon />}
                zIndex={50}
              />
            </div> */}

              <div></div>

              <FrominputDate
                dateLabel="start Date"
                dateName="start_date"
                dateplaceholder="enter start Date"
                control={control}
                errors={errors}
                mandatory={true}
              />
              <FrominputDate
                dateLabel="end Date"
                dateName="end_date"
                dateplaceholder="enter end Date"
                control={control}
                errors={errors}
                mandatory={true}
              />

              {/* <div className="w-full mb-4">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Expiry Date
                </label>
              </div>

              <DatePicker
                inputClass="custom-input focus:ring-0 "
                arrow={true}
                arrowClassName="text-[--text-color] text-font14"
                render={<InputIcon />}
                zIndex={50}
              />
            </div> */}

              {/* <div className="w-full mb-3">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Announcement Type
                </label>
              </div>
              <TableSelect />
            </div> */}
              <FormInputTime
                TimeLabel="Start Time"
                TimeName="start_time"
                Timeplaceholder="enter start time"
                control={control}
                errors={errors}
                mandatory={true}
              />
              <FormInputTime
                TimeLabel="end Time"
                TimeName="end_time"
                Timeplaceholder="enter end time"
                control={control}
                errors={errors}
                mandatory={true}
              />

              {/* <div className="w-full mb-3">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Priority Level
                </label>
              </div>
              <TableSelect />
            </div> */}

              {/* <div className="w-full mb-3">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Audience
                </label>
              </div>
              <TableSelect />
            </div> */}

              {/* <div className="">
              <div className="w-full mb-3">
                <div className="w-full mb-3 text-left">
                  <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                    Status
                  </label>
                </div>
                <div className="flex justify-start items-center gap-x-4">
                  <div className="flex items-center mb-4">
                    <input
                      id="default-radio-1"
                      type="radio"
                      value=""
                      name="default-radio"
                      className="w-4 h-4 text-[--green] border-[--green] focus:ring-[--green]  focus:ring-2"
                    />
                    <label
                      htmlFor="default-radio-1"
                      className="ms-2 text-sm font-normal text-[--text-color]"
                    >
                      Active
                    </label>
                  </div>
                  <div className="flex items-center mb-4">
                    <input
                      id="default-radio-2"
                      type="radio"
                      value=""
                      name="default-radio"
                      className="w-4 h-4 text-[--green] border-[--green] focus:ring-[--green]  focus:ring-2"
                    />
                    <label
                      htmlFor="default-radio-2"
                      className="ms-2 text-sm font-normal text-[--text-color]"
                    >
                      Inactive
                    </label>
                  </div>
                </div>
              </div>
            </div> */}
            </div>
            <FormTextEditor
              style="w-full h-auto"
              editorLabel="Discreption"
              editorName="discreption"
              mandatory={true}
              control={control}
              errors={errors}
            />

            {/* <div className="w-full mb-1 text-left">
              <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                Discreption
              </label>
              <Texteditor style="w-full h-auto col-span-12 mb-5" />
            </div> */}

            {/* <div className="w-full col-span-full md:col-span-6 xl:col-span-3 mb-3">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Attachments
                </label>
              </div>

              <div className="flex items-center justify-center w-full h-40  border border-[--border] cursor-pointer">
                <label
                  htmlFor="dropzone-file"
                  className="flex flex-col items-center justify-center w-full "
                >
                  <div className="flex flex-col items-center justify-center ">
                    <BsFillCloudUploadFill className="text-[--green] text-font30 font-extrabold" />
                    <p className="mb-2 text-sm text-[--text-color] mt-2">
                      Drag and drop a image here or click
                    </p>
                    <div className="button mt-2">Upload</div>
                  </div>
                  <input id="dropzone-file" type="file" className="hidden" />
                </label>
              </div>
            </div> */}
            <ImageUploader
              file={""}
              onFileChange={() => {}}
              label="Attachments"
              handleRemoveImage
              accept=""
            />
          </div>
        </div>
      </Maincontent>
    </>
  );
}

export default Page;
