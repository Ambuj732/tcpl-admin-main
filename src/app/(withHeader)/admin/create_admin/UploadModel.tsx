"use client";
import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import ImageUploader from "./ImageUploader";
import { Globalcontext } from "@/global/GlobalContext";

function UploadModel({
  model,
  setModel,
  setValue,
  accept,
  setValueKey,
}: {
  model: boolean;
  setModel: any;
  setValue: any;
  accept: any;
  setValueKey: string;
}) {
  const [frontImage, setFrontImage] = useState<string | null>(null);
  const { setReload, setDocType, docType, selectedDoc, setSelectedDoc } =
    Globalcontext();

  const changeFileName = (originalFile: any, newName: string) => {
    const newFile = new File([originalFile], newName, {
      type: originalFile.type,
      lastModified: originalFile.lastModified,
    });

    return newFile;
  };

  const handleFrontChange = (file: string | null) => {
    const obj = {
      name: docType?.name,
      file:
        docType?.type === "stamp" ? changeFileName(file, docType?.name) : file,
      type: docType?.type,
      id: selectedDoc.length + 1,
      isPdf: false,
    };

    setSelectedDoc([...selectedDoc, obj]);
    setFrontImage(file);
  };

  return (
    <>
      {model && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="max-w-[550px] max-h-full relative p-4 w-full">
            <div className="relative bg-[--bg-white] rounded-md shadow ">
              <div className="flex items-center justify-between p-4 border-b rounded-t bg-[--background] border-[--border] ">
                <h3 className="text-font16 font-semibold text-[--text-color] uppercase">
                  Upload KYC Document
                </h3>
                <button
                  type="button"
                  className=" bg-[--green] text-[--bg-white] rounded-full text-sm w-6 h-6 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                  data-modal-hide="default-modal"
                  onClick={() => setModel(!model)}
                >
                  <IoMdClose />
                </button>
              </div>
              <div className="p-5">
                <form>
                  {/* <div className="w-full">
                    <div className="w-full md:w-[48.33%] mb-4">
                      <div className="w-full mb-1 text-left">
                        <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                          Document Number
                        </label>
                      </div>
                      <input
                        type="number"
                        placeholder="Document Number"
                        className="form-control"
                      />
                    </div>
                  </div> */}
                  {/* <div className="w-full md:w-1/2 mb-4 border border-[--border] rounded-md flex justify-center items-center min-h-[200px] h-full">
                      <div className="p-4">
                        <p className="text-font14 font-normal text-[--text-color] text-left capitalize mb-2">
                          Front of Document
                        </p>
                        <input
                          type="file"
                          placeholder="Document Number"
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="w-full md:w-1/2 mb-4 border border-[--border] rounded-md flex justify-center items-center min-h-[200px] h-full">
                      <p className="text-font15 font-normal text-[--text-color] text-left capitalize">
                        Back of Document
                      </p>
                      <input
                        type="file"
                        placeholder="Document Number"
                        className="form-control"
                      />
                    </div> */}
                  <div className="w-full block md:flex justify-center items-center gap-x-4">
                    <ImageUploader
                      label="Front of Document"
                      onFileChange={handleFrontChange}
                      file={frontImage}
                      handleRemoveImage={() => {
                        setFrontImage(null);
                        const newArr = [...selectedDoc];
                        newArr.pop();
                        setSelectedDoc(newArr);
                      }}
                      accept={accept}
                    />
                  </div>
                  <div className="w-full">
                    <div className="w-full mb-4 mt-t">
                      <h6 className="text-font15 font-medium text-[--text-color] text-left capitalize">
                        Take a Photo of ID{" "}
                      </h6>
                      <p className="text-font14 font-normal text-[--text-color] text-left capitalize">
                        File size must be between 10KB and 5120KB in
                        ..jpg/.jpeg/.png format.
                      </p>
                    </div>
                    <div className="w-full">
                      <div className=" gap-x-5 flex justify-center items-center">
                        <button
                          type="button"
                          className="button !px-8"
                          onClick={() => {
                            setFrontImage(null);
                            setModel(!model);
                            setValue(`${setValueKey}`, "");
                            setDocType({});
                          }}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="button !px-8"
                          onClick={() => {
                            setFrontImage(null);

                            setValue(`${setValueKey}`, "");
                            setModel(!model);
                            setDocType({});
                          }}
                        >
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default UploadModel;
