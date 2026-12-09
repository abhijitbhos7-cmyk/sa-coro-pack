import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import QuoteForm from "@/components/forms/QuoteForm";

export const metadata = {
  title: "Contact Us | SA Coro Pack",
  description:
    "Get in touch with SA Coro Pack in Uruli Devachi, Pune for corrugated boxes, tapes, and bulk packaging quotes.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-neutral-200 bg-brand-charcoal py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.18em] text-red-400 uppercase">
            Contact
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">Get In Touch</h1>
          <p className="mt-3 max-w-2xl text-base text-neutral-300">
            We&apos;d love to hear from you. Send us your requirements and our team will
            respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-neutral-200 bg-brand-gray p-6">
              <h2 className="text-xl font-bold text-brand-charcoal">
                Contact Information
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-neutral-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                  <div>
                    <p className="font-semibold text-brand-charcoal">Factory &amp; Office</p>
                    <p className="mt-0.5 text-neutral-600">{siteConfig.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                  <div>
                    <p className="font-semibold text-brand-charcoal">Office Phone</p>
                    <a
                      href={siteConfig.officePhoneHref}
                      className="mt-0.5 block text-neutral-600 hover:text-brand-red"
                    >
                      {siteConfig.officePhone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                  <div>
                    <p className="font-semibold text-brand-charcoal">Email</p>
                    {siteConfig.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="mt-0.5 block text-neutral-600 hover:text-brand-red"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                  <div>
                    <p className="font-semibold text-brand-charcoal">Office Hours</p>
                    <p className="mt-0.5 text-neutral-600">{siteConfig.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Leadership Direct Contacts */}
            <div className="rounded-lg border border-neutral-200 bg-white p-6">
              <h3 className="text-base font-bold text-brand-charcoal">
                Direct Management Contacts
              </h3>
              <div className="mt-4 space-y-4">
                {siteConfig.leadership.map((person) => (
                  <div
                    key={person.name}
                    className="border-l-2 border-brand-red pl-3.5 text-sm"
                  >
                    <p className="font-bold text-brand-charcoal">{person.name}</p>
                    <p className="text-xs text-neutral-500">{person.role}</p>
                    <p className="mt-1 font-medium text-neutral-700">
                      {person.phones.join(" / ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-2xl font-bold text-brand-charcoal">
                Request a Custom Quote
              </h2>
              <p className="mt-1 mb-6 text-sm text-neutral-600">
                Fill out the form below for bulk orders, custom dimensions, or product
                samples.
              </p>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}