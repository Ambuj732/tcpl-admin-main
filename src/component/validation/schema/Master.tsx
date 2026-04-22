import * as yup from "yup";

// HSN Schema
export const hsnSchema = yup.object().shape({
  hsnsac_code: yup
    .string()
    .required("HSN/SAC code is required")
    .min(3, "HSN/SAC code must be at least 3 characters long")
    .matches(/^[a-zA-Z0-9]+$/, "HSN/SAC code must be alphanumeric"),
  tax_rate: yup
    .string()
    .required("Tax rate must be provided")
    .matches(
      /^(100(\.0{1,2})?|[1-9]?\d(\.\d{1,2})?)$/,
      "Tax rate must be a valid percentage"
    ),

  description: yup.string().required("Description is required"),
});

export const chargeSchema = yup.object().shape({
  hsn_code: yup.string().required("HSN/SAC code is required"),
  charge_type: yup.string().required("Charge type must be provided"),
  charge: yup.string().required("Charge is required"),
});

// Service Schema
export const serviceSchema = yup.object().shape({
  service_name: yup.string().required("Service name must be provided"),
  description: yup.string().required("Description must be provided"),
});

// Service Provider Schema
export const serviceProviderSchema = (isSubService: boolean) =>
  yup.object().shape({
    // sp_name: yup.string().required("Service provider name must be provided"),
    // service_id: yup.number().required("Service ID is required"),
    label: !isSubService
      ? yup.string().required("Please enter Label")
      : yup.string().notRequired(),
    hsn_sac: !isSubService
      ? yup.number().required("HSN/SAC code is required")
      : yup.number().notRequired(),
    // charges: yup.mixed().required("Charges are required"),
    tds_rate: !isSubService
      ? yup
          .string()
          .required("tds rate is required")
          .matches(/^\d+$/, "please enter number")
      : yup.string().notRequired(),
    charges_type: yup.string().required("Charge type is required"),
  });

// Document List Schema
export const docList = yup.object().shape({
  label_name: yup.string().required("Label name must be provided"),
  document_name: yup.string().required("Document name must be provided"),
  document_slug: yup.string().required("Document slug is required"),
});
