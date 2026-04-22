"use client";
import React, { useState } from "react";
import toast from "react-hot-toast";
import Image from "next/image";
import btnloader from "@/img/tcplBtnLoader.gif";

function ImportServiceProviderModal({
  modal,
  setModal,
  handelSubmit, // 👈 PapaParse handler from parent
}: any) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    if (!selectedFile.name.toLowerCase().endsWith(".csv")) {
      toast.error("Only CSV files are allowed!");
      return;
    }

    setFile(selectedFile);
  };

  const handleImport = async () => {
    if (!file) {
      toast.error("Please select a file!");
      return;
    }

    setLoading(true);

    try {
      // 👇 Call parent import logic (PapaParse)
      await handelSubmit({ file: [file] });

      setModal(false);
      setFile(null);
    } catch (err) {
      toast.error("Failed to import CSV");
    } finally {
      setLoading(false);
    }
  };

  if (!modal) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-md w-[90%] md:w-[450px] p-5 shadow-lg border border-[--border]">
        <h3 className="text-font18 font-semibold mb-4">
          Import Service Provider (CSV)
        </h3>

        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="w-full border rounded p-2 text-font13"
        />

        {file && (
          <p className="text-font12 text-green-600 mt-1">
            Selected: {file.name}
          </p>
        )}

        <div className="flex justify-end gap-2 mt-4">
          <button
            className="button bg-gray-400"
            onClick={() => setModal(false)}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            className="button"
            onClick={handleImport}
            disabled={loading || !file}
          >
            {loading ? (
              <Image src={btnloader} alt="loading" className="w-5 h-5" />
            ) : (
              "Import"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ImportServiceProviderModal;

// "use client";
// import React, { useState } from "react";
// import toast from "react-hot-toast";
// import Image from "next/image";
// import btnloader from "@/img/tcplBtnLoader.gif";
// import { handleImportApi } from "@/apiSection/master/serviceProviderApi";

// function ImportServiceProviderModal({ modal, setModal, onSuccess }: any) {
//   const [file, setFile] = useState<File | null>(null);
//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selectedFile = e.target.files?.[0];

//     if (!selectedFile) return;

//     const allowedTypes = [
//       "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//       "application/vnd.ms-excel",
//       "text/csv",
//     ];

//     if (!allowedTypes.includes(selectedFile.type)) {
//       toast.error("Only Excel or CSV files are allowed!");
//       return;
//     }

//     setFile(selectedFile);
//   };

//   const handleImport = async () => {
//     if (!file) {
//       toast.error("Please select a file!");
//       return;
//     }

//     setLoading(true);

//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("is_import", "true");

//     try {
//       const result = await handleImportApi(
//         "control_panel/import-export/ServiceProvider/",
//         formData
//       );

//       if (result.st) {
//         toast.success(result.message || "Imported successfully!");
//         setModal(false);
//         setFile(null);
//         onSuccess?.();
//       } else {
//         toast.error(result.msg || "Import failed!");
//         if (result.errors) console.log("Validation errors:", result.errors);
//       }
//     } catch {
//       toast.error("Something went wrong!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleClose = () => {
//     setModal(false);
//     setFile(null);
//   };

//   if (!modal) return null;

//   return (
//     <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
//       <div className="bg-white rounded-md w-[90%] md:w-[450px] p-5 shadow-lg">
//         <h3 className="text-font18 font-semibold text-[--text-color] mb-4">
//           Import Service Providers
//         </h3>

//         <div className="mb-4">
//           <label className="block text-font13 text-[--text-color] mb-1">
//             Upload Excel or CSV File
//           </label>
//           <input
//             type="file"
//             accept=".xlsx, .xls, .csv"
//             onChange={handleFileChange}
//             className="w-full border border-[--border] rounded p-2 text-font13"
//           />
//           {file && (
//             <p className="text-font12 text-green-600 mt-1">
//               Selected: {file.name}
//             </p>
//           )}
//         </div>

//         <div className="flex justify-end gap-2 mt-4">
//           <button
//             type="button"
//             className="button bg-gray-400"
//             onClick={handleClose}
//             disabled={loading}
//           >
//             Cancel
//           </button>

//           <button
//             type="button"
//             className="button"
//             onClick={handleImport}
//             disabled={loading || !file}
//           >
//             {loading ? (
//               <Image
//                 src={btnloader}
//                 alt="loading"
//                 className="w-[20px] h-[21px] mx-auto"
//               />
//             ) : (
//               "Import"
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ImportServiceProviderModal;

// // "use client";
// // import React, { useState } from "react";
// // import toast from "react-hot-toast";
// // import Image from "next/image";
// // import btnloader from "@/img/tcplBtnLoader.gif";

// // function ImportServiceProviderModal({ modal, setModal }: any) {
// //   const [file, setFile] = useState<any>(null);
// //   const [loading, setLoading] = useState(false);

// //   const handleFileChange = (e: any) => {
// //     const selectedFile = e.target.files[0];

// //     const allowedTypes = [
// //       "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
// //       "application/vnd.ms-excel",
// //       "text/csv",
// //     ];

// //     if (!allowedTypes.includes(selectedFile.type)) {
// //       toast.error("Only Excel or CSV files are allowed!");
// //       return;
// //     }

// //     setFile(selectedFile);
// //   };

// //   const handleImport = async () => {
// //     if (!file) {
// //       toast.error("Please select a file!");
// //       return;
// //     }

// //     setLoading(true);

// //     try {
// //       const formData = new FormData();
// //       formData.append("file", file);
// //       formData.append("is_import", "true");

// //       const response = await fetch(
// //         "control_panel/import-export/ServiceProvider/",
// //         {
// //           method: "POST",
// //           body: formData,
// //         }
// //       );
// //       console.log("response::: ", response);

// //       const result = await response.json();
// //       console.log("result::import-time: ", result);

// //       if (result?.status === "success") {
// //         toast.success(result.message || "Imported successfully!");
// //         setModal(false);
// //       } else {
// //         toast.error(result?.message || "Import failed!");
// //       }
// //     } catch (error) {
// //       toast.error("Something went wrong!");
// //     }

// //     setLoading(false);
// //   };

// //   if (!modal) return null;

// //   return (
// //     <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
// //       <div className="bg-white rounded-md w-[90%] md:w-[450px] p-5 shadow-lg">
// //         <h3 className="text-font18 font-semibold text-[--text-color] mb-4">
// //           Import Service Providers
// //         </h3>

// //         <div className="mb-4">
// //           <label className="block text-font13 text-[--text-color] mb-1">
// //             Upload Excel or CSV File
// //           </label>
// //           <input
// //             type="file"
// //             accept=".xlsx, .xls, .csv"
// //             onChange={handleFileChange}
// //             className="w-full border border-[--border] rounded p-2 text-font13"
// //           />
// //         </div>

// //         <div className="flex justify-end gap-2 mt-4">
// //           <button
// //             type="button"
// //             className="button bg-gray-400"
// //             onClick={() => setModal(false)}
// //           >
// //             Cancel
// //           </button>

// //           <button
// //             type="button"
// //             className="button"
// //             onClick={handleImport}
// //             disabled={loading}
// //           >
// //             {loading ? (
// //               <Image
// //                 src={btnloader}
// //                 alt="loading"
// //                 className="w-[20px] h-[21px] mx-auto"
// //               />
// //             ) : (
// //               "Import"
// //             )}
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default ImportServiceProviderModal;

// // // "use client";
// // // import React, { useState } from "react";
// // // import toast from "react-hot-toast";
// // // import Image from "next/image";
// // // import btnloader from "@/img/tcplBtnLoader.gif";

// // // function ImportServiceProviderModal({ modal, setModal, importUrl }: any) {
// // //   const [file, setFile] = useState<any>(null);
// // //   const [loading, setLoading] = useState(false);

// // //   const handleFileChange = (e: any) => {
// // //     const selectedFile = e.target.files[0];
// // //     const allowedTypes = [
// // //       "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
// // //       "application/vnd.ms-excel",
// // //       "text/csv",
// // //     ];

// // //     if (!allowedTypes.includes(selectedFile.type)) {
// // //       toast.error("Only Excel or CSV files are allowed!");
// // //       return;
// // //     }

// // //     setFile(selectedFile);
// // //   };

// // //   const handleImport = async () => {
// // //     if (!file) {
// // //       toast.error("Please select a file!");
// // //       return;
// // //     }

// // //     setLoading(true);

// // //     try {
// // //       const formData = new FormData();
// // //       formData.append("file", file);

// // //       const response = await fetch(importUrl, {
// // //         method: "POST",
// // //         body: formData,
// // //       });

// // //       const result = await response.json();

// // //       if (result?.status === "success") {
// // //         toast.success("File imported successfully!");
// // //         setModal(false);
// // //       } else {
// // //         toast.error(result?.message || "Import failed!");
// // //       }
// // //     } catch (error) {
// // //       toast.error("Something went wrong!");
// // //     }

// // //     setLoading(false);
// // //   };

// // //   if (!modal) return null;

// // //   return (
// // //     <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
// // //       <div className="bg-white rounded-md w-[90%] md:w-[450px] p-5 shadow-lg">
// // //         <h3 className="text-font18 font-semibold text-[--text-color] mb-4">
// // //           Import Service Providers
// // //         </h3>

// // //         <div className="mb-4">
// // //           <label className="block text-font13 text-[--text-color] mb-1">
// // //             Upload Excel or CSV File
// // //           </label>
// // //           <input
// // //             type="file"
// // //             accept=".xlsx, .xls, .csv"
// // //             onChange={handleFileChange}
// // //             className="w-full border border-[--border] rounded p-2 text-font13"
// // //           />
// // //         </div>

// // //         <div className="flex justify-end gap-2 mt-4">
// // //           <button
// // //             type="button"
// // //             className="button bg-gray-400"
// // //             onClick={() => setModal(false)}
// // //           >
// // //             Cancel
// // //           </button>

// // //           <button
// // //             type="button"
// // //             className="button"
// // //             onClick={handleImport}
// // //             disabled={loading}
// // //           >
// // //             {loading ? (
// // //               <Image
// // //                 src={btnloader}
// // //                 alt="loading"
// // //                 className="w-[20px] h-[21px] mx-auto"
// // //               />
// // //             ) : (
// // //               "Import"
// // //             )}
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default ImportServiceProviderModal;
