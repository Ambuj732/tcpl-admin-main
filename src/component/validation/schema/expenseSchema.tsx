import * as yup from "yup";

// for file validation
const MAX_UPLOAD_SIZE = 1024 * 1024 * 10; // 10MB

export const expenseSchema = yup.object().shape({
  paymenttype: yup.boolean(),

  expense_date: yup.mixed().required("Expense date is required"),
  expense_amount: yup
    .string()
    .required("Expense amount is required")
    .matches(/^\d+$/, { message: "Expense amount must be a positive number" }),
  expense_payment_type: yup.string().required("Payment type is required"),
  expense_transaction_receipt_no: yup.string().when("paymenttype", {
    is: true,
    then: (schema) =>
      schema.required("Transaction Receipt no. is required").matches(/^\d+$/, {
        message: "Transaction Receipt no. must be a positive number",
      }),
  }),
  expense_type: yup.string().required("Expense type is required"),
  gst_no: yup.mixed().required("GST number is required"),
  firm_name: yup.mixed().required("Firm name is required"),
  expense_tax_amount: yup.mixed().required("Tax amount is required"),
  expense_tax_rate: yup.mixed().required("Tax rate is required"),
  expense_description: yup.string().notRequired(),
  expense_attachment: yup
    .mixed()
    .test("fileSize", "File size must be less than 10MB", (file: any) => {
      return !file || (file[0] && file[0].size <= MAX_UPLOAD_SIZE);
    })
    .nullable(),
});
