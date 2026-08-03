import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Upload } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { involvementSchema, type InvolvementInput } from "@/lib/involvement-schema";
import { submitInvolvement } from "@/lib/involvement.functions";
import {
  VOLUNTEER_INTERESTS,
  VOLUNTEER_SKILLS,
  VOLUNTEER_TYPES,
  volunteerRegistrationSchema,
  type VolunteerRegistrationInput,
} from "@/lib/volunteer-schema";
import { submitVolunteerRegistration } from "@/lib/volunteer.functions";

export type InvolvementKind = InvolvementInput["kind"];

type Errors = Record<string, string | undefined>;

type Attachment = NonNullable<VolunteerRegistrationInput["photo"]>;

const COPY: Record<
  Exclude<InvolvementKind, "volunteer">,
  { title: string; description: string; messageLabel: string; placeholder: string }
> = {
  partner: {
    title: "Partner with us",
    description: "Share your organisation and the kind of collaboration you have in mind.",
    messageLabel: "What partnership are you proposing?",
    placeholder: "Your idea, scope, timelines…",
  },
  story: {
    title: "Share a story",
    description: "Tell us about the person, place, or moment that deserves to be documented.",
    messageLabel: "Tell us the story",
    placeholder: "Who is it about, where is it from, why does it matter…",
  },
};

export function InvolvementFormDialog({
  kind,
  onOpenChange,
}: {
  kind: InvolvementKind | null;
  onOpenChange: (open: boolean) => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  function close(open: boolean) {
    if (!open) setStatus("idle");
    onOpenChange(open);
  }

  return (
    <Dialog open={kind !== null} onOpenChange={close}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-3xl">
        {kind === "volunteer" && status !== "done" && (
          <VolunteerForm status={status} setStatus={setStatus} />
        )}
        {kind && kind !== "volunteer" && status !== "done" && (
          <GeneralInvolvementForm kind={kind} status={status} setStatus={setStatus} />
        )}

        {status === "done" && (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-11 w-11 text-accent" aria-hidden="true" />
            <DialogHeader>
              <DialogTitle className="mt-5 text-2xl">Thank you</DialogTitle>
              <DialogDescription>
                Your response has reached the Framezomania Foundation team. We will get back to
                you soon.
              </DialogDescription>
            </DialogHeader>
            <button
              type="button"
              onClick={() => close(false)}
              className="mt-7 rounded-sm border border-border px-6 py-2.5 text-sm transition-colors hover:border-accent"
            >
              Close
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function VolunteerForm({
  status,
  setStatus,
}: {
  status: "idle" | "sending" | "done";
  setStatus: (status: "idle" | "sending" | "done") => void;
}) {
  const submit = useServerFn(submitVolunteerRegistration);
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);

    try {
      const [photo, resume] = await Promise.all([
        fileToAttachment(form.get("photo")),
        fileToAttachment(form.get("resume")),
      ]);

      const parsed = volunteerRegistrationSchema.safeParse({
        fullName: String(form.get("fullName") ?? ""),
        dateOfBirth: String(form.get("dateOfBirth") ?? ""),
        mobileNumber: String(form.get("mobileNumber") ?? ""),
        whatsappNumber: String(form.get("whatsappNumber") ?? ""),
        emailAddress: String(form.get("emailAddress") ?? ""),
        cityState: String(form.get("cityState") ?? ""),
        highestQualification: String(form.get("highestQualification") ?? ""),
        currentOccupation: String(form.get("currentOccupation") ?? ""),
        volunteerTypes: form.getAll("volunteerTypes").map(String),
        skills: form.getAll("skills").map(String),
        otherSkill: String(form.get("otherSkill") ?? ""),
        areasOfInterest: form.getAll("areasOfInterest").map(String),
        hoursPerWeek: String(form.get("hoursPerWeek") ?? ""),
        motivation: String(form.get("motivation") ?? ""),
        agreed: form.get("agreed") === "on",
        photo,
        resume,
      });

      if (!parsed.success) {
        const next: Errors = {};
        for (const issue of parsed.error.issues) {
          const key = String(issue.path[0] ?? "form");
          if (!next[key]) next[key] = issue.message;
        }
        setErrors(next);
        return;
      }

      setErrors({});
      setStatus("sending");
      await submit({ data: parsed.data });
      setStatus("done");
      element.reset();
    } catch (error) {
      setStatus("idle");
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-2xl sm:text-3xl">
          Framezomania Foundation – Volunteer Registration Form
        </DialogTitle>
        <DialogDescription>
          Share your details, skills, interests, and availability. Required fields are marked with *.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="mt-3 space-y-8" noValidate>
        <FormSection title="Personal Information">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full Name *" name="fullName" error={errors.fullName} required />
            <Field
              label="Date of Birth *"
              name="dateOfBirth"
              type="date"
              error={errors.dateOfBirth}
              required
            />
            <Field label="Mobile Number *" name="mobileNumber" type="tel" error={errors.mobileNumber} required />
            <Field label="WhatsApp Number *" name="whatsappNumber" type="tel" error={errors.whatsappNumber} required />
            <Field label="Email Address *" name="emailAddress" type="email" error={errors.emailAddress} required />
            <Field label="City & State *" name="cityState" error={errors.cityState} required />
          </div>
        </FormSection>

        <FormSection title="Education & Occupation">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Highest Qualification *" name="highestQualification" error={errors.highestQualification} required />
            <Field label="Current Occupation *" name="currentOccupation" error={errors.currentOccupation} required />
          </div>
        </FormSection>

        <FormSection title="Volunteer Type">
          <CheckboxGrid name="volunteerTypes" options={VOLUNTEER_TYPES} />
          <ErrorText error={errors.volunteerTypes} />
        </FormSection>

        <FormSection title="Skills (Select all that apply)">
          <CheckboxGrid name="skills" options={VOLUNTEER_SKILLS} />
          <div className="mt-4 max-w-md">
            <Field label="Other skill" name="otherSkill" placeholder="Please specify" error={errors.otherSkill} />
          </div>
          <ErrorText error={errors.skills} />
        </FormSection>

        <FormSection title="Areas of Interest">
          <CheckboxGrid name="areasOfInterest" options={VOLUNTEER_INTERESTS} />
          <ErrorText error={errors.areasOfInterest} />
        </FormSection>

        <FormSection title="Availability">
          <div className="max-w-xs">
            <Field
              label="Hours per Week *"
              name="hoursPerWeek"
              type="number"
              min="1"
              max="168"
              error={errors.hoursPerWeek}
              required
            />
          </div>
        </FormSection>

        <FormSection title="Why do you want to volunteer with us?">
          <Textarea
            id="motivation"
            name="motivation"
            rows={6}
            required
            placeholder="Tell us what inspires you and how you hope to contribute…"
          />
          <ErrorText error={errors.motivation} />
        </FormSection>

        <FormSection title="Upload (Optional)">
          <div className="grid gap-4 sm:grid-cols-2">
            <FileField label="Photo" name="photo" accept="image/jpeg,image/png,image/webp" />
            <FileField
              label="Resume / Portfolio"
              name="resume"
              accept=".pdf,.doc,.docx,image/jpeg,image/png"
            />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Maximum 5 MB per file.</p>
        </FormSection>

        <div>
          <label className="flex cursor-pointer items-start gap-3 rounded-md border border-border p-4">
            <input
              type="checkbox"
              name="agreed"
              className="mt-1 h-4 w-4 accent-current"
              required
            />
            <span className="text-sm">I agree to volunteer with Framezomania Foundation.</span>
          </label>
          <ErrorText error={errors.agreed} />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
          {status === "sending" ? "Submitting…" : "Submit Registration"}
        </button>
      </form>
    </>
  );
}

function GeneralInvolvementForm({
  kind,
  status,
  setStatus,
}: {
  kind: Exclude<InvolvementKind, "volunteer">;
  status: "idle" | "sending" | "done";
  setStatus: (status: "idle" | "sending" | "done") => void;
}) {
  const submit = useServerFn(submitInvolvement);
  const [errors, setErrors] = useState<Errors>({});
  const copy = COPY[kind];

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = involvementSchema.safeParse({
      kind,
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      organisation: String(form.get("organisation") ?? ""),
      message: String(form.get("message") ?? ""),
    });

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      await submit({ data: parsed.data });
      setStatus("done");
    } catch {
      setStatus("idle");
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-2xl">{copy.title}</DialogTitle>
        <DialogDescription>{copy.description}</DialogDescription>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="mt-2 space-y-4" noValidate>
        <Field label="Full name" name="name" error={errors.name} required />
        <Field label="Email" name="email" type="email" error={errors.email} required />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Phone (optional)" name="phone" error={errors.phone} />
          <Field label={kind === "partner" ? "Organisation" : "Organisation (optional)"} name="organisation" error={errors.organisation} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">{copy.messageLabel}</Label>
          <Textarea id="message" name="message" rows={5} placeholder={copy.placeholder} />
          <ErrorText error={errors.message} />
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
          {status === "sending" ? "Sending…" : "Submit"}
        </button>
      </form>
    </>
  );
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-4 border-b border-border pb-2 text-base font-semibold">{title}</h3>
      {children}
    </section>
  );
}

function CheckboxGrid({ name, options }: { name: string; options: readonly string[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {options.map((option) => (
        <label key={option} className="flex cursor-pointer items-center gap-3 rounded-md border border-border px-3 py-3 text-sm transition-colors hover:border-accent/70">
          <input type="checkbox" name={name} value={option} className="h-4 w-4 accent-current" />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}

function FileField({ label, name, accept }: { label: string; name: string; accept: string }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <label className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-border px-4 py-4 text-sm hover:border-accent">
        <Upload className="h-4 w-4 text-accent" />
        <span>Choose file</span>
        <Input id={name} name={name} type="file" accept={accept} className="sr-only" />
      </label>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  required,
  placeholder,
  min,
  max,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
  min?: string;
  max?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} required={required} placeholder={placeholder} min={min} max={max} />
      <ErrorText error={error} />
    </div>
  );
}

function ErrorText({ error }: { error?: string }) {
  return error ? <p className="mt-2 text-xs text-destructive">{error}</p> : null;
}

async function fileToAttachment(value: FormDataEntryValue | null): Promise<Attachment | undefined> {
  if (!(value instanceof File) || value.size === 0) return undefined;
  const maxBytes = 5 * 1024 * 1024;
  if (value.size > maxBytes) throw new Error(`${value.name} is larger than 5 MB.`);
  const buffer = await value.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
  }
  return {
    filename: value.name,
    content: btoa(binary),
    contentType: value.type || "application/octet-stream",
  };
}
