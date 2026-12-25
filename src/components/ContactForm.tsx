import { useState, type FormEvent } from "react";
import { checkEmail, checkMessage, checkName, collectErrors, type Errors } from "../lib/validate";
import { DemoResult } from "./DemoResult";
import { SelectField, TextArea, TextField } from "./Fields";
import { Button } from "./ui";

export const topics = [
  { value: "buying", label: "Buying a home" },
  { value: "selling", label: "Selling a home" },
  { value: "developments", label: "New developments" },
  { value: "other", label: "Something else" },
];
const empty = { name: "", email: "", message: "" };

export function ContactForm({ topic: initialTopic, message, to }: { topic: string; message: string; to?: string }) {
  const start = { ...empty, message };
  const [topic, setTopic] = useState(initialTopic);
  const [values, setValues] = useState(start);
  const [errors, setErrors] = useState<Errors<typeof empty>>({});
  const [done, setDone] = useState(false);
  const bind = (key: keyof typeof empty) => ({ value: values[key], error: errors[key], onChange: (value: string) => setValues({ ...values, [key]: value }) });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = collectErrors<typeof empty>({ name: checkName(values.name), email: checkEmail(values.email), message: checkMessage(values.message) });
    setErrors(found);
    if (!Object.keys(found).length) setDone(true);
  };

  if (done) {
    return (
      <DemoResult title="Your message is ready" onReset={() => { setValues(start); setDone(false); }} resetLabel="Write another">
        <p>
          {topics.find((item) => item.value === topic)?.label}, for {to ?? "the Lisbon office"}. We would normally answer {values.email.trim()} within one working day.
        </p>
      </DemoResult>
    );
  }
  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-6">
      {to && <p className="font-semibold text-wine">To: {to}</p>}
      <SelectField label="What is it about?" value={topic} onChange={setTopic} options={topics} />
      <div className="grid items-start gap-6 sm:grid-cols-2 sm:gap-4">
        <TextField label="Full name" name="name" autoComplete="name" {...bind("name")} />
        <TextField label="Email" name="email" type="email" autoComplete="email" {...bind("email")} />
      </div>
      <TextArea label="Message" placeholder="Two bedrooms, morning light, no more than three flights of stairs…" {...bind("message")} />
      <Button type="submit" className="self-start">Send message</Button>
    </form>
  );
}
