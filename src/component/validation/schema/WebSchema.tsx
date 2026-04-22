import { z } from "zod";
import * as Yup from "yup";
// for file validation
const allowedFileTypes = ["image/jpeg", "image/png", "image/jpg"];
const MAX_UPLOAD_SIZE = 1024 * 1024 * 10; // 10MB

export const bannerSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  image_for_web: Yup.mixed()
    .test(
      "fileType",
      "Invalid Format: Upload .jpg, .jpeg, .png.",
      (file: any) =>
        !file || (file && file[0] && allowedFileTypes.includes(file[0].type))
    )
    .test(
      "fileSize",
      "File size must be less than 10MB",
      (file: any) =>
        !file || (file && file[0] && file[0].size <= MAX_UPLOAD_SIZE)
    )
    .optional(),
  image_for_mobile: Yup.mixed()
    .test(
      "fileType",
      "Invalid Format: Upload .jpg, .jpeg, .png.",
      (file: any) =>
        !file || (file && file[0] && allowedFileTypes.includes(file[0].type))
    )
    .test(
      "fileSize",
      "File size must be less than 10MB",
      (file: any) =>
        !file || (file && file[0] && file[0].size <= MAX_UPLOAD_SIZE)
    )
    .optional(),
  description: Yup.string().required("Description is required"),
});

export const partnerSchema = Yup.object().shape({
  partner_name: Yup.string()
    .required("Partner name is required")
    .min(1, "Partner name must be 1 or more characters long"),
  logo: Yup.mixed()
    .test(
      "fileSize",
      "File size must be less than 10MB",
      (file: any) =>
        !file || (file && file[0] && file[0].size <= MAX_UPLOAD_SIZE)
    )
    .optional(),
  description: Yup.string()
    .required("Description is required")
    .min(1, "Description must be 1 or more characters long"),
});

export const youtubeSchema = Yup.object().shape({
  video_title: Yup.string()
    .required("Video title is required")
    .min(1, "Title must be 1 or more characters long"),
  youtube_link: Yup.string()
    .required("YouTube link is required")
    .url("Invalid YouTube link")
    .min(1, "YouTube link must be 1 or more characters long")
    .test(
      "youtube-link-format",
      "Please provide a valid YouTube link",
      (value: any) => value && value.includes("/watch?v=")
    ),
  youtube_thumbnail_image: Yup.mixed()
    .test(
      "fileSize",
      "File size must be less than 10MB",
      (file: any) =>
        !file || (file && file[0] && file[0].size <= MAX_UPLOAD_SIZE)
    )
    .optional(),
});

export const testimonialSchema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .min(1, "Name must be 1 or more characters long"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required")
    .min(1, "Email must be 1 or more characters long"),
  title: Yup.string()
    .required("Title is required")
    .min(1, "Title must be 1 or more characters long"),
  comments: Yup.string()
    .required("Comments are required")
    .min(1, "Comments must be 1 or more characters long"),
});

export const serviceGroupSchema = Yup.object().shape({
  group_name: Yup.string()
    .required("Group name is required")
    .min(1, "Group name must be 1 or more characters long"),
  description: Yup.string()
    .required("Description is required")
    .min(1, "Description must be 1 or more characters long"),
});

export const aboutUsSchema = Yup.object().shape({
  about_us_desc: Yup.string().required("About Us description is required"),
  our_focus_desc: Yup.string().required("Our Focus description is required"),
  our_mission_desc: Yup.string().required(
    "Our Mission description is required"
  ),
  our_vision_desc: Yup.string().required("Our Vision description is required"),
});

export const randomStuffSchema = Yup.object().shape({
  privacy_policy_desc: Yup.string().required(
    "privacy policy description is required"
  ),
  terms_of_service_desc: Yup.string().required(
    "terms of service description is required"
  ),
  cancellation_policy_desc: Yup.string().required(
    "cancellation policy description is required"
  ),
});

export const contactEnquirySchema = Yup.object().shape({
  ce_status: Yup.string().required("please select contact status"),
});

export const webServiceSchema = Yup.object().shape({
  title: Yup.string().required("service title is required"),
  description: Yup.string().required("Description is required"),
  services_group: Yup.string().notRequired(),
});
