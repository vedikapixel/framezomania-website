import { useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Heart, CheckCircle2, Download } from "lucide-react";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/site/Reveal";

/* ------------------------------------------------------------------
 * [PLACEHOLDER] Replace with the foundation's real payment details.
 * ------------------------------------------------------------------ */
const UPI_ID = "framezomania@upi"; // [PLACEHOLDER] official UPI ID / VPA
const PAYEE_NAME = "Framezomania Foundation";
const PRESET_AMOUNTS = [100, 250, 500, 1000, 2500];

const donorSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
});

function buildUpiUri(amount: number) {
  const params = new URLSearchParams({
    pa: UPI_ID,
    pn: PAYEE_NAME,
    am: amount.toFixed(2),
    cu: "INR",
    tn: "Donation to Framezomania Foundation",
  });
  return `upi://pay?${params.toString()}`;
}

type Step = "qr" | "details" | "receipt";

export function DonateSection() {
  const [amount, setAmount] = useState<number | null>(null);
  const [custom, setCustom] = useState("");
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("qr");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string | undefined; email?: string | undefined }>({});
  const [receiptId, setReceiptId] = useState("");
  const [receiptDate, setReceiptDate] = useState("");

  const activeAmount = amount ?? 0;
  const upiUri = useMemo(() => buildUpiUri(activeAmount || 1), [activeAmount]);

  const startDonation = (value: number) => {
    if (!value || value <= 0) return;
    setAmount(value);
    setStep("qr");
    setErrors({});
    setOpen(true);
  };

  const submitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = donorSchema.safeParse({ name, email });
    if (!parsed.success) {
      const f = parsed.error.flatten().fieldErrors;
      setErrors({ name: f.name?.[0], email: f.email?.[0] });
      return;
    }
    setErrors({});
    setReceiptId(
      `FZF-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    );
    setReceiptDate(
      new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    );
    setStep("receipt");
  };

  const downloadReceipt = () => {
    const lines = [
      `${PAYEE_NAME} — Donation Receipt`,
      `Receipt No: ${receiptId}`,
      `Date: ${receiptDate}`,
      `Donor: ${name}`,
      `Email: ${email}`,
      `Amount: INR ${activeAmount.toFixed(2)}`,
      `Paid to UPI: ${UPI_ID}`,
      "",
      "Thank you for supporting our work.",
      "[PLACEHOLDER] 80G / registration details to be added.",
    ].join("\n");
    const url = URL.createObjectURL(new Blob([lines], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${receiptId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="donate" className="mx-auto max-w-3xl px-5 py-24 sm:py-32">
      <Reveal>
        <div className="text-center">
          <Heart className="mx-auto h-6 w-6 text-accent" aria-hidden="true" />
          <h2 className="mt-6 text-4xl leading-[1.1] sm:text-5xl">Support Us</h2>
          <p className="mx-auto mt-6 max-w-prose text-base leading-relaxed text-muted-foreground">
            We are a non-profit organisation and rely heavily on donations. If you believe in
            the potential of our cause, you can support our efforts. Individuals and
            organisations alike can help us fund our work, and we share a clear account of how
            every contribution is used.
          </p>
        </div>

        <div className="mt-12 rounded-sm border border-border bg-card p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Choose an amount
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {PRESET_AMOUNTS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => startDonation(value)}
                className="rounded-full border border-border bg-secondary px-6 py-3 text-sm font-medium text-secondary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                ₹{value.toLocaleString("en-IN")}
              </button>
            ))}
          </div>

          <form
            className="mt-7 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]"
            onSubmit={(e) => {
              e.preventDefault();
              startDonation(Number(custom));
            }}
          >
            <div>
              <Label htmlFor="custom-amount" className="text-xs text-muted-foreground">
                Or enter another amount (₹)
              </Label>
              <Input
                id="custom-amount"
                type="number"
                min={1}
                max={1000000}
                inputMode="numeric"
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                placeholder="1000"
                className="mt-2"
              />
            </div>
            <button
              type="submit"
              disabled={!custom || Number(custom) <= 0}
              className="mt-2 h-10 self-end rounded-full bg-accent px-8 text-sm font-medium text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Donate Now
            </button>
          </form>

          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            [PLACEHOLDER] UPI ID currently set to <span className="font-medium">{UPI_ID}</span>.
            Send me your real UPI ID, bank details and 80G / registration number and I will
            update the QR and receipt.
          </p>
        </div>
      </Reveal>

      <Dialog
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          if (!v) setStep("qr");
        }}
      >
        <DialogContent className="sm:max-w-md">
          {step === "qr" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  Donate ₹{activeAmount.toLocaleString("en-IN")}
                </DialogTitle>
                <DialogDescription>
                  Scan this QR with any UPI app (GPay, PhonePe, Paytm) to pay exactly ₹
                  {activeAmount.toLocaleString("en-IN")}.
                </DialogDescription>
              </DialogHeader>

              <div className="mx-auto rounded-sm border border-border bg-card p-5">
                <QRCodeSVG value={upiUri} size={200} level="M" marginSize={1} />
              </div>
              <p className="text-center text-sm text-muted-foreground">
                UPI ID: <span className="font-medium text-foreground">{UPI_ID}</span>
              </p>

              <button
                type="button"
                onClick={() => setStep("details")}
                className="mt-2 w-full rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                I&apos;ve completed the payment
              </button>
            </>
          )}

          {step === "details" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">Your receipt details</DialogTitle>
                <DialogDescription>
                  Tell us who to make the receipt out to for your ₹
                  {activeAmount.toLocaleString("en-IN")} contribution.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={submitDetails} className="space-y-4" noValidate>
                <div>
                  <Label htmlFor="donor-name">Full name</Label>
                  <Input
                    id="donor-name"
                    value={name}
                    maxLength={100}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!errors.name}
                    className="mt-2"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-destructive">{errors.name}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="donor-email">Email</Label>
                  <Input
                    id="donor-email"
                    type="email"
                    value={email}
                    maxLength={255}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!!errors.email}
                    className="mt-2"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-destructive">{errors.email}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Generate receipt
                </button>
              </form>
            </>
          )}

          {step === "receipt" && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-2xl">
                  <CheckCircle2 className="h-5 w-5 text-accent" aria-hidden="true" />
                  Thank you, {name.split(" ")[0]}
                </DialogTitle>
                <DialogDescription>
                  Your contribution keeps our work moving forward.
                </DialogDescription>
              </DialogHeader>

              <dl className="rounded-sm border border-border bg-secondary/50 p-5 text-sm">
                {[
                  ["Receipt No.", receiptId],
                  ["Date", receiptDate],
                  ["Donor", name],
                  ["Email", email],
                  ["Amount", `₹${activeAmount.toLocaleString("en-IN")}`],
                  ["Paid to", UPI_ID],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-4 border-b border-border/60 py-2 last:border-0"
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-muted-foreground">
                [PLACEHOLDER] 80G tax-exemption and registration details will appear here once
                you share them.
              </p>

              <button
                type="button"
                onClick={downloadReceipt}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download receipt
              </button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
