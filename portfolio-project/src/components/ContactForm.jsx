"use client";

import { useState } from "react";

// EmailJS public identifiers. They are meant to be shipped to the browser.
const SERVICE_ID = "service_3cp5gko";
const TEMPLATE_ID = "template_98rglca";
const PUBLIC_KEY = "KNSzBn9XelLoxtXmE";
const OWNER_EMAIL = "sonalpathinayaka7@gmail.com";

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = "Enter an email address I can reply to.";
  if (!message.trim()) errors.message = "Write a message first.";
  return errors;
}

export default function ContactForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      return;
    }

    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: values.name,
          from_email: values.email,
          to_name: "Sonal Pathinayaka",
          to_email: OWNER_EMAIL,
          message: values.message,
        },
        PUBLIC_KEY,
      );
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? "textarea" : "input";
    return (
      <div className="field">
        <label htmlFor={name}>{label}</label>
        <Tag
          id={name}
          name={name}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          {...props}
        />
        {errors[name] && <p className="error" id={`${name}-error`}>{errors[name]}</p>}
      </div>
    );
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      {field("name", "Your name", { type: "text", autoComplete: "name" })}
      {field("email", "Your email", { type: "email", autoComplete: "email" })}
      {field("message", "Message", { rows: 5 })}
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <p className="form-status" role="status">
        {status === "sent" && "Message sent. I'll reply by email."}
        {status === "failed" && `The message didn't send. Please email ${OWNER_EMAIL} instead.`}
      </p>
    </form>
  );
}
