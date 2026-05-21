"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { schoolData } from "@/lib/school";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";
import { FormInput, FormTextarea } from "@/components/ui/FormInput";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <div className="bg-[var(--primary)] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumb items={[{ label: "Contact" }]} />
          <h1 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mt-4">
            Contact Us
          </h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <ScrollReveal animation="fade-in-left">
              <Card className="p-8">
                <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold mb-6">Get in Touch</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-[var(--primary-light)]">
                      <MapPin className="w-6 h-6 text-[var(--primary)]" />
                    </div>
                    <div>
                      <h5 className="font-semibold">Address</h5>
                      <p className="text-sm opacity-70">{schoolData.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-[var(--primary-light)]">
                      <Phone className="w-6 h-6 text-[var(--primary)]" />
                    </div>
                    <div>
                      <h5 className="font-semibold">Phone</h5>
                      <p className="text-sm opacity-70">{schoolData.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-[var(--primary-light)]">
                      <Mail className="w-6 h-6 text-[var(--primary)]" />
                    </div>
                    <div>
                      <h5 className="font-semibold">Email</h5>
                      <p className="text-sm opacity-70">{schoolData.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-[var(--primary-light)]">
                      <Clock className="w-6 h-6 text-[var(--primary)]" />
                    </div>
                    <div>
                      <h5 className="font-semibold">Office Hours</h5>
                      <p className="text-sm opacity-70">Mon - Sat: 8:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>
              </Card>
            </ScrollReveal>
            <ScrollReveal animation="fade-in-right">
              <Card className="p-8">
                <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold mb-6">Send a Message</h3>
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <h4 className="font-semibold text-xl mb-2">Message Sent!</h4>
                    <p className="opacity-70">Thank you for reaching out. We will get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <FormInput name="name" label="Your Name" required />
                      <FormInput name="email" type="email" label="Email Address" required />
                    </div>
                    <FormInput name="phone" type="tel" label="Phone Number" />
                    <FormInput name="subject" label="Subject" required />
                    <FormTextarea name="message" label="Message" rows={5} required />
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[var(--primary)] text-white font-semibold hover:bg-[var(--primary-dark)] transition-colors"
                    >
                      <Send className="w-4 h-4" /> Send Message
                    </button>
                  </form>
                )}
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal animation="fade-in-up">
            <div className="rounded-2xl overflow-hidden h-[400px]">
              <iframe
                src={schoolData.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="School Location"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}