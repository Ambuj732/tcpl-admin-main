import { z } from "zod";
import * as Yup from "yup";

// for file validation
const MAX_UPLOAD_SIZE = 1024 * 1024 * 10; // 10MB

export const productCategory = Yup.object().shape({
  category_name: Yup.string().required("Category name must be provided"),
  category_description: Yup.string().required("Description must be provided"),
});

export const productlist = Yup.object().shape({
  product_category: Yup.number()
    .min(1, "Category must be provided")
    .required("Category must be provided"),
  brand_name: Yup.string().required("Brand must be provided"),
  model_name: Yup.string().required("Title must be provided"),
  // date: Yup.string().required("Date must be provided"),
  price: Yup.string().required("Price must be provided"),
  quantity: Yup.string().required("Quantity must be provided"),
  description: Yup.string().required("Description must be provided"),
  model_number: Yup.string().required("Model number must be provided"),

  product_img: Yup.mixed()
    .test(
      "fileSize",
      "File size must be less than 10MB",
      (file: any) =>
        !file || (file && file[0] && file[0].size <= MAX_UPLOAD_SIZE)
    )
    .optional(),
});
// export const productCategory = z.object({
//   category_name: z
//     .string()
//     .min(1, { message: "Category name must be provided" }),
//   category_description: z
//     .string()
//     .min(1, { message: "Description must be provided" }),
// });

// export const productlist = z.object({
//   product_category: z.number().min(1, { message: "Category must be provided" }),
//   brand_name: z.string().min(1, { message: "Brand must be provided" }),
//   model_name: z.string().min(1, { message: "Title must be provided" }),
//   date: z.string(),
//   price: z.string().min(1, { message: "Price must be provided" }),
//   quantity: z.string().min(1, { message: "Quantity must be provided" }),
//   description: z.string().min(1, { message: "Description must be provided" }),
//   product_img: z
//     .any()
//     .optional()
//     .refine((file) => {
//       return !file || file[0]?.size <= MAX_UPLOAD_SIZE;
//     }, "File size must be less than 10MB"),
// });
