import { z } from "zod";

export const VOLUNTEER_TYPES = ["Full Time", "Part Time", "Weekend", "Online/Remote"] as const;
export const VOLUNTEER_SKILLS = [
  "AI & Digital Skills",
  "Photography",
  "Videography",
  "Video Editing",
  "Graphic Design",
  "Content Writing",
  "Social Media",
  "Teaching/Training",
  "Event Management",
  "Community Outreach",
  "Fundraising",
] as const;
export const VOLUNTEER_INTERESTS = [
  "Education",
  "Healthcare",
  "Culture",
  "India Story Project",
  "Skill Development",
] as const;

const attachmentSchema = z.object({
  filename: z.string().min(1).max(180),
  content: z.string().min(1),
  contentType: z.string().min(1).max(120),
});

export const volunteerRegistrationSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  dateOfBirth: z.string().min(1, "Please enter your date of birth"),
  mobileNumber: z.string().trim().min(7, "Please enter a valid mobile number").max(20),
  whatsappNumber: z.string().trim().min(7, "Please enter a valid WhatsApp number").max(20),
  emailAddress: z.string().trim().email("Please enter a valid email address").max(255),
  cityState: z.string().trim().min(2, "Please enter your city and state").max(120),
  highestQualification: z.string().trim().min(2, "Please enter your qualification").max(150),
  currentOccupation: z.string().trim().min(2, "Please enter your current occupation").max(150),
  volunteerTypes: z.array(z.enum(VOLUNTEER_TYPES)).min(1, "Select at least one volunteer type"),
  skills: z.array(z.string()).min(1, "Select at least one skill"),
  otherSkill: z.string().trim().max(120).optional().or(z.literal("")),
  areasOfInterest: z.array(z.enum(VOLUNTEER_INTERESTS)).min(1, "Select at least one area of interest"),
  hoursPerWeek: z.coerce.number().int().min(1, "Enter at least 1 hour").max(168),
  motivation: z.string().trim().min(20, "Please tell us a little more").max(3000),
  agreed: z.literal(true, { errorMap: () => ({ message: "You must agree before submitting" }) }),
  photo: attachmentSchema.optional(),
  resume: attachmentSchema.optional(),
});

export type VolunteerRegistrationInput = z.infer<typeof volunteerRegistrationSchema>;
