import { title } from "process";
import * as yup from "yup";

// for file validation
const MAX_UPLOAD_SIZE = 1024 * 1024 * 10; // 3MB
const validMimeTypes = ["application/pdf", "image/jpeg", "image/png"];

export const ReleaseSchema = yup.object().shape({
  title: yup.string().required("Please enter title"),
  announcement_type: yup.string().required("Please select announcement type"),
  date: yup.string().required("Please select date"),
  expiry_date: yup.string().required("Please select expiry date"),
  start_time: yup.string().required("Please select start time"),
  end_time: yup.string().required("Please select end time"),
  description: yup.string().required("Please enter description"),
  attachment_doc: yup
    .mixed()
    .nullable()
    .test(
      "fileSize",
      "File size must be less than 10MB",
      (value: any) =>
        !value || (value && value[0] && value[0].size <= MAX_UPLOAD_SIZE)
    ),
});
