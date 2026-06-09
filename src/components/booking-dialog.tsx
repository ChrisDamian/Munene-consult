import { useState, type ReactNode } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Calendar, Loader2, ExternalLink } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Replace this with your Google Calendar appointment / Calendly link.
export const CALENDAR_BOOKING_URL = "https://calendar.app.google/your-booking-link";

const bookingSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Enter a valid email").max(254),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  preferred_date: z.string().trim().max(20).optional().or(z.literal("")),
  preferred_time: z.string().trim().max(20).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Tell me a bit about your project").max(2000),
});

export function BookingDialog({ trigger }: { trigger: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = bookingSchema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      company: fd.get("company") ?? "",
      preferred_date: fd.get("preferred_date") ?? "",
      preferred_time: fd.get("preferred_time") ?? "",
      message: fd.get("message"),
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
      }
    setSubmitting(true);
    const { error } = await supabase.from("bookings").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company || null,
      preferred_date: parsed.data.preferred_date || null,
      preferred_time: parsed.data.preferred_time || null,
      message: parsed.data.message,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Couldn't send your request. Please try again or use the calendar link.");
      return;
    }
    toast.success("Booking request sent! Christopher will be in touch shortly.");
    setOpen(false);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Book a meeting</DialogTitle>
          <DialogDescription>
            Tell me about your project and a time that works. I'll confirm by email within 24 hours.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="b-name">Name</Label>
              <Input id="b-name" name="name" required maxLength={120} placeholder="Jane Doe" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="b-email">Email</Label>
              <Input id="b-email" name="email" type="email" required maxLength={254} placeholder="jane@company.com" />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="b-company">Company <span className="text-muted-foreground">(optional)</span></Label>
            <Input id="b-company" name="company" maxLength={120} placeholder="Acme Ltd." />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="b-date">Preferred date</Label>
              <Input id="b-date" name="preferred_date" type="date" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="b-time">Preferred time</Label>
              <Input id="b-time" name="preferred_time" type="time" />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="b-message">What would you like to discuss?</Label>
            <Textarea id="b-message" name="message" required maxLength={2000} rows={4} placeholder="A short summary of the project, scope, or question." />
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2 sm:gap-3">
            <a
              href={CALENDAR_BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-secondary transition w-full sm:w-auto"
            >
              <Calendar className="h-4 w-4" /> Book on calendar
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
              {submitting ? <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Sending…</> : "Send request"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
