import Image from "next/image";
import { FaFilePdf } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";

const DocumentView = ({
  name,
  img,
  handleRemove,
}: {
  name: string;
  img: any;
  handleRemove: any;
}) => {
  return (
    <div className="border border-[--border] rounded-sm overflow-hidden max-w-[150px]">
      <div className="bg-lightGray border-b border-[--border] flex justify-between items-center p-2">
        <p className=" text-[14px] whitespace-nowrap truncate">{name}</p>
        <div onClick={handleRemove} className=" cursor-pointer">
          <RxCross2 className=" text-[--orange]" />
        </div>
      </div>
      <div className="h-[100px] relative overflow-hidden">
        {img.type === "application/pdf" ? (
          <FaFilePdf className="text-red-500 size-[50px] m-5 object-center" />
        ) : (
          <Image
            width={250}
            height={250}
            src={URL.createObjectURL(img)}
            alt="Uploaded File"
            className="max-w-full max-h-full object-contain object-center"
          />
        )}{" "}
        {/* <Image
          src={URL.createObjectURL(img)}
          alt="logo"
          width={250}
          height={250}
          className=" max-w-full max-h-full object-contain object-center"
        /> */}
      </div>
    </div>
  );
};

export default DocumentView;
