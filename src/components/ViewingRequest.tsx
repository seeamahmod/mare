import { useState, type FormEvent } from "react";
import type { Advisor } from "../data/advisors";
import type { Home } from "../data/homes";
import { checkEmail, checkName, collectErrors, type Errors } from "../lib/validate";
import { DemoResult } from "./DemoResult";
import { Choice, TextField } from "./Fields";
import { Button, TextLink } from "./ui";

const empty = { name: "", email: "" };

export function ViewingRequest({ home, advisor }: { home: Home; advisor: Advisor }) {
  const [values, setValues] = useState(empty);
  const [mode, setMode] = useState<"person" | "video">("person");
  const [errors, setErrors] = useState<Errors<typeof empty>>({});
  const [done, setDone] = useState(false);
  const first = advisor.name.split(" ")[0];

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = collectErrors<typeof empty>({ name: checkName(values.name), email: checkEmail(values.email) });
    setErrors(found);
    if (!Object.keys(found).length) setDone(true);
  };

  if (done) {
    return (
      <DemoResult title="Request complete" onReset={() => { setValues(empty); setDone(false); }}>
        <p>
          {mode === "video" ? "Live video tour" : "Visit in person"} with {first}: {home.title}, {home.area}.
        </p>
      </DemoResult>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-5">
      <h2 className="title-lg">Request a viewing</h2>
      <Choice legend="How would you like to see it?" name="mode" value={mode} onChange={setMode} options={[{ value: "person", label: "In person" }, { value: "video", label: "By video" }]} />
      <TextField label="Full name" name="name" autoComplete="name" value={values.name} error={errors.name} onChange={(name) => setValues({ ...values, name })} />
      <TextField label="Email" name="email" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={(email) => setValues({ ...values, email })} />
      <Button type="submit">Ask {first} for a time</Button>
      <TextLink to={`/book-a-viewing?home=${home.slug}`}>Or choose a date yourself</TextLink>
    </form>
  );
}
