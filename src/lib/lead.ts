import { durasealStains } from "../data/stains";

export const projectTypeOptions = [
  "Hardwood Floor Refinishing",
  "Hardwood Floor Installation",
  "Hardwood Floor Repair",
  "Stairs & Railings",
  "Custom Floor/Stain Patterns",
  "LVP",
  "Engineered Hardwoods",
  "Not Sure Yet"
] as const;

export const preferredContactOptions = ["Phone", "Email", "Either"] as const;
export const projectSizeOptions = ["Under 500 sq ft", "Over 500 sq ft", "Not sure yet"] as const;
export const workOptionOptions = [
  "Base shoe / quarter round",
  "Baseboards",
  "Furniture moving",
  "Appliance moving",
  "Carpet removal",
  "Old flooring removal",
  "Subfloor repair",
  "Stairs",
  "Railings",
  "Lace-in repair",
  "Flush vents",
  "Stain samples",
  "Other preparation / finish work"
] as const;

export type ProjectType = (typeof projectTypeOptions)[number];
export type PreferredContactMethod = (typeof preferredContactOptions)[number];
export type ProjectSize = (typeof projectSizeOptions)[number];
export type WorkOption = (typeof workOptionOptions)[number];
export type LeadUploadKind = "photo" | "video";

export type LeadUploadMetadata = {
  name: string;
  type: string;
  size: number;
  kind: LeadUploadKind;
};

export const leadUploadLimits = {
  maxPhotos: 12,
  maxVideos: 1,
  maxPhotoSize: 8 * 1024 * 1024,
  maxVideoSize: 25 * 1024 * 1024
} as const;

export const allowedPhotoTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif"
] as const;

export const allowedVideoTypes = ["video/mp4", "video/quicktime", "video/webm"] as const;

export type LeadInput = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  projectType: ProjectType;
  projectSize: ProjectSize;
  workOptions: WorkOption[];
  message: string;
  preferredContactMethod: PreferredContactMethod;
  sourcePage: string;
  landingPage: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
};

export type LeadValidationResult =
  | { ok: true; data: LeadInput }
  | { ok: false; errors: Record<string, string> };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLeadFields(formData: FormData): LeadValidationResult {
  const fullName = getText(formData, "name").replace(/\s+/g, " ");
  const [nameFirst = "", ...nameRest] = fullName ? fullName.split(" ") : [];
  const firstName = fullName ? nameFirst : getText(formData, "first_name");
  const lastName = fullName ? nameRest.join(" ") : getText(formData, "last_name");
  const phone = getText(formData, "phone");
  const email = getText(formData, "email").toLowerCase();
  const city = getText(formData, "city");
  const projectType = getText(formData, "project_type") || "Not Sure Yet";
  const projectSize = getText(formData, "project_size") || "Not sure yet";
  const workOptions = formData
    .getAll("work_options")
    .filter((value): value is string => typeof value === "string" && value.trim().length > 0)
    .map((value) => value.trim());
  const rawMessage = getText(formData, "message");
  const slug = getText(formData, "stain");
  const stain = durasealStains.find((item) => item.slug === slug);
  const prefix = stain ? `Stain to discuss: DuraSeal ${stain.name}.` : "";
  const notes = prefix && rawMessage.startsWith(prefix)
    ? rawMessage.slice(prefix.length).trim()
    : rawMessage;
  const message = [prefix, notes].filter(Boolean).join(" ");
  const preferredContactMethod = getText(formData, "preferred_contact_method") || "Phone";
  const sourcePage = getPagePath(formData, "source_page");
  const landingPage = getPagePath(formData, "landing_page");
  const utmSource = getText(formData, "utm_source");
  const utmMedium = getText(formData, "utm_medium");
  const utmCampaign = getText(formData, "utm_campaign");

  const errors: Record<string, string> = {};

  // Short-form leads only require a name and phone; everything else is optional.
  if (!firstName) errors.first_name = "Enter your name.";
  if (email && !emailPattern.test(email)) errors.email = "Enter a valid email address.";
  if (phone.replace(/\D/g, "").length < 10) errors.phone = "Enter a valid phone number.";
  if (!isProjectType(projectType)) errors.project_type = "Choose a project type.";
  if (!isProjectSize(projectSize)) errors.project_size = "Choose a project size.";
  if (workOptions.some((option) => !isWorkOption(option))) {
    errors.work_options = "Choose valid work options.";
  }
  if (!isPreferredContactMethod(preferredContactMethod)) {
    errors.preferred_contact_method = "Choose how you would like us to follow up.";
  }
  if (message.length > 2000) errors.message = "Shorten the notes to fit 2,000 characters including your stain choice.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      firstName,
      lastName,
      phone,
      email,
      city,
      projectType: projectType as ProjectType,
      projectSize: projectSize as ProjectSize,
      workOptions: workOptions as WorkOption[],
      message,
      preferredContactMethod: preferredContactMethod as PreferredContactMethod,
      sourcePage,
      landingPage,
      utmSource,
      utmMedium,
      utmCampaign
    }
  };
}

function getPagePath(form: FormData, field: string) {
  const path = getText(form, field).split(/[?#]/)[0];
  return /^\/(?!\/)[a-z0-9/-]{0,240}$/i.test(path) ? path : "";
}

export type LeadUploadFiles = {
  photos: File[];
  videos: File[];
};

export function validateLeadFiles({ photos, videos }: LeadUploadFiles) {
  return validateLeadUploadMetadata([
    ...photos.map((file) => ({
      name: file.name,
      type: file.type,
      size: file.size,
      kind: "photo" as const
    })),
    ...videos.map((file) => ({
      name: file.name,
      type: file.type,
      size: file.size,
      kind: "video" as const
    }))
  ]);
}

export function getLeadUploadFiles(formData: FormData): LeadUploadFiles {
  const photos = formData
    .getAll("photos")
    .filter((value): value is File => value instanceof File && value.size > 0);
  const videos = formData
    .getAll("videos")
    .filter((value): value is File => value instanceof File && value.size > 0);

  return { photos, videos };
}

export function getLeadFiles(uploadFiles: LeadUploadFiles) {
  return [...uploadFiles.photos, ...uploadFiles.videos];
}

export function getLeadUploadMetadata({ photos, videos }: LeadUploadFiles): LeadUploadMetadata[] {
  return [
    ...photos.map((file) => ({
      name: file.name,
      type: file.type,
      size: file.size,
      kind: "photo" as const
    })),
    ...videos.map((file) => ({
      name: file.name,
      type: file.type,
      size: file.size,
      kind: "video" as const
    }))
  ];
}

export function validateLeadUploadMetadata(files: LeadUploadMetadata[]) {
  const errors: Record<string, string> = {};
  const photoTypes = new Set<string>(allowedPhotoTypes);
  const videoTypes = new Set<string>(allowedVideoTypes);
  const photos = files.filter((file) => file.kind === "photo");
  const videos = files.filter((file) => file.kind === "video");

  if (photos.length > leadUploadLimits.maxPhotos) {
    errors.photos = `Upload up to ${leadUploadLimits.maxPhotos} photos.`;
  }

  for (const file of photos) {
    if (!file.name || !Number.isFinite(file.size) || file.size <= 0) {
      errors.photos = "Choose valid photo files.";
      break;
    }
    if (!photoTypes.has(file.type)) {
      errors.photos = "Photos must be JPG, PNG, WebP, HEIC, or HEIF files.";
      break;
    }
    if (file.size > leadUploadLimits.maxPhotoSize) {
      errors.photos = "Each photo must be 8 MB or smaller.";
      break;
    }
  }

  if (videos.length > leadUploadLimits.maxVideos) {
    errors.videos = `Upload up to ${leadUploadLimits.maxVideos} video.`;
  }

  for (const file of videos) {
    if (!file.name || !Number.isFinite(file.size) || file.size <= 0) {
      errors.videos = "Choose a valid video file.";
      break;
    }
    if (!videoTypes.has(file.type)) {
      errors.videos = "Video must be MP4, MOV, or WebM.";
      break;
    }
    if (file.size > leadUploadLimits.maxVideoSize) {
      errors.videos = "Video must be 25 MB or smaller.";
      break;
    }
  }

  if (files.some((file) => file.kind !== "photo" && file.kind !== "video")) {
    errors.form = "Choose valid project files.";
  }

  return errors;
}

function getText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function isProjectType(value: string): value is ProjectType {
  return projectTypeOptions.includes(value as ProjectType);
}

function isPreferredContactMethod(value: string): value is PreferredContactMethod {
  return preferredContactOptions.includes(value as PreferredContactMethod);
}

function isProjectSize(value: string): value is ProjectSize {
  return projectSizeOptions.includes(value as ProjectSize);
}

function isWorkOption(value: string): value is WorkOption {
  return workOptionOptions.includes(value as WorkOption);
}
