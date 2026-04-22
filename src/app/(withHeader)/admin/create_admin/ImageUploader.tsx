import React from "react";
import { BsCloudUpload } from "react-icons/bs";
import { RxCross2 } from "react-icons/rx";
import Image from "next/image";
import toast from "react-hot-toast";
import { FaFilePdf } from "react-icons/fa6";

// Define the props for the component
interface ImageUploaderProps {
  file: any;
  onFileChange: (file: string | null) => void;
  label: string;
  handleRemoveImage: any;
  accept: any;
}
const ImageUploader: React.FC<ImageUploaderProps> = ({
  file,
  onFileChange,
  label,
  handleRemoveImage,
  accept,
}) => {
  const [dragActive, setDragActive] = React.useState(false);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);

    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      const uploadedFile: any = event.dataTransfer.files[0];
      onFileChange(uploadedFile);
    }
  };
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (file) {
      toast.error("file is already selected");
      return;
    }
    if (event.target.files && event.target.files[0]) {
      const selectedFile: any = event.target.files[0];
      onFileChange(selectedFile);
    }
  };

  // const handleRemoveImage = () => {
  //   setFile(null);
  // };

  return (
    <div className="max-w-full md:max-w-[200px] w-full lg:order-2 mb-3 md:mb-0 ">
      <h2 className="text-[14px] text-[--text-color] mb-1">{label}</h2>
      <div
        className={`border border-[--border] rounded-sm p-5 flex flex-col justify-center items-center gap-y-2 ${
          dragActive ? "bg-gray-200" : ""
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="relative">
          {file ? (
            <>
              <div
                className="absolute -right-4 -top-1 cursor-pointer"
                onClick={handleRemoveImage}
              >
                <RxCross2 />
              </div>
              {file.type === "application/pdf" ? (
                <FaFilePdf className="text-red-500 size-[50px]" />
              ) : (
                <Image
                  width={100}
                  height={100}
                  src={URL.createObjectURL(file)}
                  alt="Uploaded File"
                  className="size-[50px] object-cover rounded-full"
                />
              )}{" "}
              {/* <Image
                width={100}
                height={100}
                src={URL.createObjectURL(file)}
                alt="Profile"
                className="size-[50px] object-cover rounded-full"
              /> */}
            </>
          ) : (
            <BsCloudUpload fill="#3ea089" className="size-[50px]" />
          )}
        </div>
        <p className="text-[12px] text-center">
          Drag and drop an image here or click
        </p>
        <input
          type="file"
          id={label}
          // id="fileInput"
          className="hidden"
          onChange={handleFileSelect}
          // accept={`${ifPdf ? ".pdf" : ["image/*", ".pdf"]}`}
          accept={accept}
        />
        <label
          // htmlFor="fileInput"
          htmlFor={label}
          className="button cursor-pointer"
        >
          UPLOAD
        </label>
      </div>
    </div>
  );
};

export default ImageUploader;
