"use client";

import { useState } from "react";
import { schoolData } from "@/lib/school";
import { FormInput, FormTextarea } from "@/components/ui/FormInput";
import { Card } from "@/components/ui/Card";
import { Send, CheckCircle } from "lucide-react";

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <Card className="max-w-2xl mx-auto p-8">
          <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold mb-6 text-center">
            Admission Enquiry
          </h3>
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h4 className="font-semibold text-xl mb-2">Thank You!</h4>
              <p className="opacity-70">We have received your enquiry. Our team will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <FormInput name="parentName" label="Parent/Guardian Name" required />
                <FormInput name="email" type="email" label="Email Address" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <FormInput name="phone" type="tel" label="Phone Number" required />
                <FormInput name="studentName" label="Student Name" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <FormInput name="class" label="Class Applying For" required />
                <FormInput name="city" label="City" required />
              </div>
              <FormTextarea name="message" label="Message (Optional)" rows={4} />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[var(--primary)] text-white font-semibold hover:bg-[var(--primary-dark)] transition-colors"
              >
                <Send className="w-4 h-4" /> Submit Enquiry
              </button>
            </form>
          )}
        </Card>
      </div>
    </section>
  );
}