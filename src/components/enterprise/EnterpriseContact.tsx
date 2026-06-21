"use client";

import { useState } from "react";
import { company, services } from "@/data/enterprise";
import { miraiProducts } from "@/data/mirai";

export default function EnterpriseContact({
  initialIntent = "",
  initialProduct = "",
  initialService = ""
}: {
  initialIntent?: string;
  initialProduct?: string;
  initialService?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    intent: initialIntent,
    product: initialProduct,
    service: initialService,
    message: ""
  });

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="uv-glass-card rounded-[34px] p-8 text-[#07111f]">
        <h2 className="text-3xl font-semibold">Request received.</h2>
        <p className="mt-4 text-slate-600">
          Thanks. This local website build recorded your request in the current session state. Connect a secure backend or CRM endpoint when production lead capture is ready.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="uv-glass-card rounded-[34px] p-6 text-[#07111f] lg:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" value={form.name} onChange={(value) => update("name", value)} required />
        <Field label="Work email" type="email" value={form.email} onChange={(value) => update("email", value)} required />
        <Field label="Company" value={form.company} onChange={(value) => update("company", value)} />
        <Select label="Intent" value={form.intent} onChange={(value) => update("intent", value)}>
          <option value="">Choose intent</option>
          <option value="consultation">Book consultation</option>
          <option value="request-trial">Request trial</option>
          <option value="request-access">Request access</option>
          <option value="guided-demo">Book guided demo</option>
          <option value="business-challenge">Discuss business challenge</option>
        </Select>
        <Select label="MIRAI product" value={form.product} onChange={(value) => update("product", value)}>
          <option value="">Choose product</option>
          {miraiProducts.map((product) => (
            <option key={product.slug} value={product.slug}>
              {product.name}
            </option>
          ))}
        </Select>
        <Select label="Service" value={form.service} onChange={(value) => update("service", value)}>
          <option value="">Choose service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.title}
            </option>
          ))}
        </Select>
      </div>
      <label className="mt-4 block">
        <span className="text-sm font-semibold">Business challenge</span>
        <textarea
          required
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          className="mt-2 min-h-36 w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 outline-none transition focus:border-[#006bff]"
          placeholder="Tell us what you are trying to solve."
        />
      </label>
      <p className="mt-4 text-xs leading-5 text-zinc-500">
        By submitting, you agree to be contacted about this request. Do not include passwords, secrets or sensitive customer data.
      </p>
      <button type="submit" className="uv-dark-pill mt-6 w-full justify-center">
        Send secure request
      </button>
      <p className="mt-5 text-center text-sm text-zinc-500">
        Or contact {company.email} / {company.phone}
      </p>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <input
        required={required}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 outline-none transition focus:border-[#006bff]"
      />
    </label>
  );
}

function Select({
  label,
  value,
  onChange,
  children
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 outline-none transition focus:border-[#006bff]"
      >
        {children}
      </select>
    </label>
  );
}
