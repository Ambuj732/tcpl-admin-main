import * as yup from "yup";

export const configSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  opt_in_fee: yup.string().required("Opt In Fee is required"),
  opt_in_gst: yup.string().required("Opt In GST is required"),
  free_days: yup.string().required("Free Days is required"),
  max_interest_days: yup.string().required("Max Interest Days is required"),
  daily_interest_rate: yup.string().required("Daily Interest Rate is required"),
  capitalization_policy: yup
    .string()
    .required("Capitalization Policy is required"),
  change_type: yup.string().required("Change Type is required"),
});

export const requestSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  opt_in_fee: yup.string().required("Opt In Fee is required"),
  opt_in_gst: yup.string().required("Opt In GST is required"),
  free_days: yup.string().required("Free Days is required"),
  max_interest_days: yup.string().required("Max Interest Days is required"),
  daily_interest_rate: yup.string().required("Daily Interest Rate is required"),
  capitalization_policy: yup
    .string()
    .required("Capitalization Policy is required"),
  change_type: yup.string().required("Change Type is required"),
});

export const limitSchema = yup.object().shape({
  new_limit: yup.string().required("New Limit is required"),
});

export const waveOffSchema = yup.object().shape({
  tranche_id: yup.string().required("Tranche ID is required"),
  account_id: yup.number().notRequired(),
  description: yup.string().required("Description is required"),
});
