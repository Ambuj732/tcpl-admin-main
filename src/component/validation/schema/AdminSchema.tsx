import * as yup from "yup";

// for file validation
const MAX_UPLOAD_SIZE = 1024 * 1024 * 3; // 3MB
const validMimeTypes = ["application/pdf", "image/jpeg", "image/png"];

export const AdminSchema = yup.object().shape({
  firstStep: yup.boolean(),

  name: yup.string().required("Please enter name"),
  contact_no: yup
    .string()
    .required("Please enter contact number")
    // .min(6000000000, "Contact number must be a valid number")
    // .max(9999999999, "Contact number must be a valid number"),
    .matches(/^[6-9]\d{9}$/, "Contact number must be a valid number"),
  email: yup
    .string()
    .required("Please enter an email address")
    .email("Email must be a valid email address")
    .matches(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Invalid email address"),
  // kyc_docs_id: yup.string().required("Please select KYC Document"),
  kyc_docs_id: yup.string().notRequired(),
  // !!==================== do not remove this code ================================
  // aadhar_number: yup
  //   .string()
  //   .required("Aadhaar number is required")
  //   .matches(/^\d{12}$/, "Aadhaar number must be a valid number")
  //   .min(12, "Aadhaar number must be exactly 12 digits")
  //   .max(12, "Aadhaar number must be exactly 12 digits"),
  // pan: yup
  //   .string()
  //   .required("PAN number is required")
  //   .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "PAN number must be a valid number")
  //   .min(10, "Aadhaar number must be exactly 10 digits")
  //   .max(10, "Aadhaar number must be exactly 10 digits"),
  // gst_type: yup.string().required("Please select GST type"),
  // gst_number: yup
  //   .string()
  //   .required("Please enter GST number")
  //   .matches(
  //     /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
  //     "GST number must be a valid number"
  //   )
  //   .length(15, "GST number must be 15 characters"),
  // !!==================== do not remove this code ================================
  aadhaar_number: yup.string().notRequired(),
  pan: yup.string().notRequired(),
  gst_number: yup.string().notRequired(),
  kyc_docs: yup
    .mixed()
    .nullable()
    .test(
      "fileSize",
      "File size must be less than 3MB",
      (value: any) =>
        !value || (value && value[0] && value[0].size <= MAX_UPLOAD_SIZE)
    )
    .test(
      "fileType",
      "File must be a PDF, JPEG, or PNG",
      (value: any) =>
        !value || (value && value[0] && validMimeTypes.includes(value[0].type))
    ),
  company_name: yup.string().required("Please enter company name"),
  address: yup.string().required("Please enter address"),

  state: yup.string().required("Please select state"),
  city: yup
    .string()
    .required("Please select city")
    .max(50, "City name must be 50 or fewer characters"),
  pincode: yup
    .string()
    .required("Please enter pincode")
    .matches(/^\d{6}$/, "Pincode must be a 6-digit number"),

  // gst_amount: yup.string().when("firstStep", {
  //   is: true, // Condition to check if 'isAdmin' is true
  //   then: yup.string().required("Role is required for admin"),
  //   otherwise: yup.string().notRequired(),
  // }),
  // stamp_id: yup.string().required("Please select at least one stamp"),
  // gst_amount: yup
  //   .string()
  //   .when("firstStep", {
  //     is: true,
  //     then: (schema) => schema.required("Please enter GST amount"),
  //   })
  //   .nullable(),

  aa_amount: yup
    .string()
    .when("firstStep", {
      is: true,
      then: (schema) => schema.required("Please enter agreement amount"),
    })
    .nullable(),

  // aa_amount: yup.string().required("Please enter agreement amount"),
});

export const adminServiceSchema = yup.object().shape({
  service_id: yup.string().required("Please select service name"),
  sp_id: yup.string().required("Please select service provider"),
  // applicabelity: yup.string().required("Please enter applicability"),
  charges_data: yup.array().of(
    yup.object().shape({
      minimum: yup.number().required("Minimum value is required"),
      maximum: yup.number().required("Maximum value is required"),
      rate: yup.number().required("Rate is required"),
    })
  ),
});
