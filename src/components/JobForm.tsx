import { useState, type FormEvent } from "react";
import { roles } from "../data/careers";
import { checkEmail, checkMessage, checkName, collectErrors, type Errors } from "../lib/validate";
import { DemoResult } from "./DemoResult";
import { SelectField, TextArea, TextField } from "./Fields";
import { Button } from "./ui";

const empty = { name: "", email: "", message: "" };

export function JobForm({ role, onRole }: { role: string; onRole: (role: string) => void }) {
  const [values, setValues] = useState(empty);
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
      <DemoResult title="That is all we would ask" onReset={() => { setValues(empty); setDone(false); }}>
        <p>A name, an address and a few honest lines about the {roles.find((item) => item.id === role)?.title.toLowerCase()} role.</p>
      </DemoResult>
    );
  }
  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-6">
      <SelectField label="Role" value={role} onChange={onRole} options={roles.map((item) => ({ value: item.id, label: `${item.title}, ${item.place}` }))} />
      <TextField label="Full name" name="name" autoComplete="name" {...bind("name")} />
      <TextField label="Email" name="email" type="email" autoComplete="email" {...bind("email")} />
      <TextArea label="Why this job?" placeholder="Tell us about a home you still think about." {...bind("message")} />
      <Button type="submit">Send application</Button>
    </form>
  );
}
