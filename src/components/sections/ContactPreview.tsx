import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { schoolData } from "@/lib/school";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";

export function ContactPreview() {
  return (
    <section className="py-16 md:py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          title="Get in Touch"
          subtitle="We&apos;d love to hear from you"
        />
        <ScrollReveal animation="fade-in-up">
          <div className="mt-12 grid lg:grid-cols-2 gap-8">
            <Card className="p-6">
              <h4 className="font-semibold text-[var(--foreground)] mb-4">Contact Information</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[var(--primary-light)]">
                    <MapPin className="w-5 h-5 text-[var(--primary)]" />
                  </div>
                  <div>
                    <p className="font-medium text-[var(--foreground)]">Address</p>
                    <p className="text-sm text-[var(--card-muted)]">{schoolData.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[var(--primary-light)]">
                    <Phone className="w-5 h-5 text-[var(--primary)]" />
                  </div>
                  <div>
                    <p className="font-medium text-[var(--foreground)]">Phone</p>
                    <p className="text-sm text-[var(--card-muted)]">{schoolData.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[var(--primary-light)]">
                    <Mail className="w-5 h-5 text-[var(--primary)]" />
                  </div>
                  <div>
                    <p className="font-medium text-[var(--foreground)]">Email</p>
                    <p className="text-sm text-[var(--card-muted)]">{schoolData.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[var(--primary-light)]">
                    <Clock className="w-5 h-5 text-[var(--primary)]" />
                  </div>
                  <div>
                    <p className="font-medium text-[var(--foreground)]">Office Hours</p>
                    <p className="text-sm text-[var(--card-muted)]">Mon - Sat: 8:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
            </Card>
            <div className="rounded-xl overflow-hidden min-h-[300px] border border-[var(--card-border)]">
              <iframe
                src={schoolData.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "300px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="School Location"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}