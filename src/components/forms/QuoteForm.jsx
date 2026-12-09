"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function QuoteForm({ defaultProduct = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    category: defaultProduct || "Corrugated Boxes",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-green-600" />
        <h3 className="text-xl font-bold text-brand-charcoal">
          Thank You, {formData.name}!
        </h3>
        <p className="mt-2 text-sm text-neutral-600">
          Your packaging inquiry has been received. Our Pune team will respond as soon as
          possible.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: "",
              company: "",
              email: "",
              phone: "",
              category: defaultProduct || "Corrugated Boxes",
              message: "",
            });
          }}
          className="mt-5 rounded-md bg-brand-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-red-dark"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full rounded-md border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            Company Name
          </label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Your company"
            className="w-full rounded-md border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="w-full rounded-md border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-md border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-neutral-700">
          Product Requirement
        </label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
        >
          {defaultProduct && <option value={defaultProduct}>{defaultProduct}</option>}
          <option value="Corrugated Boxes">Corrugated Boxes</option>
          <option value="Industrial Tapes">Industrial Tapes</option>
          <option value="Packaging Rolls & Wraps">Packaging Rolls &amp; Wraps</option>
          <option value="Custom Printed Packaging">Custom Printed Packaging</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-neutral-700">
          Specifications / Message *
        </label>
        <textarea
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Mention box dimensions, ply/GSM, estimated quantity, or custom print requirements..."
          className="w-full rounded-md border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-red-dark"
      >
        <Send className="h-4 w-4" />
        Submit Inquiry
      </button>
    </form>
  );
}