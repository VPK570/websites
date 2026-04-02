"use client";

import { useState, type FormEvent } from "react";

export default function BookingForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle"
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setStatus("success");

    setTimeout(() => {
      setStatus("idle");
      (e.target as HTMLFormElement).reset();
    }, 3000);
  };

  return (
    <section className="py-24 bg-surface-container-low" id="booking">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-surface-container-lowest rounded-2xl ambient-shadow p-8 md:p-12 border border-outline-variant/20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-headline font-bold text-on-surface mb-3">
              Schedule Your Visit
            </h2>
            <p className="text-on-surface-variant">
              Take the first step towards a healthier, brighter smile.
            </p>
          </div>

          {status === "success" && (
            <div className="mb-8 p-4 bg-primary/10 border border-primary/20 rounded-xl text-center text-primary font-medium">
              Appointment request submitted successfully! We will contact you shortly.
            </div>
          )}

          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            onSubmit={handleSubmit}
          >
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-semibold text-on-surface-variant px-1">
                Patient Name
              </label>
              <input
                id="name"
                className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                name="name"
                placeholder="Enter full name"
                required
                type="text"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-semibold text-on-surface-variant px-1">
                Phone Number
              </label>
              <input
                id="phone"
                className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                name="phone"
                placeholder="+91 00000 00000"
                required
                type="tel"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label htmlFor="email" className="text-sm font-semibold text-on-surface-variant px-1">
                Email Address
              </label>
              <input
                id="email"
                className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                name="email"
                placeholder="your@email.com"
                required
                type="email"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="service" className="text-sm font-semibold text-on-surface-variant px-1">
                Service Required
              </label>
              <select
                id="service"
                className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                name="service"
                required
              >
                <option value="">Select a service</option>
                <option>Teeth Cleaning</option>
                <option>Teeth Whitening</option>
                <option>Dental Implants</option>
                <option>Braces & Aligners</option>
                <option>Root Canal Treatment</option>
                <option>Cosmetic Dentistry</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="date" className="text-sm font-semibold text-on-surface-variant px-1">
                Preferred Date
              </label>
              <input
                id="date"
                className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                name="date"
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div className="md:col-span-2 pt-4">
              <button
                className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-lg hover:bg-primary-container transition-all shadow-lg hover:shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed"
                type="submit"
                disabled={status === "submitting"}
              >
                {status === "submitting"
                  ? "Submitting..."
                  : status === "success"
                    ? "Submitted!"
                    : "Confirm Appointment Request"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
