import { useState, type FormEvent } from "react";
import { homeTypes, locations } from "../data/homes";
import { checkEmail, checkName, checkPhone, collectErrors, type Errors } from "../lib/validate";
import { DemoResult } from "./DemoResult";
import { SelectField, TextArea, TextField, toOptions } from "./Fields";
import { Button } from "./ui";

const empty = { name: "", email: "", phone: "", area: "Cascais", type: "Apartment", bedrooms: "3", about: "" };
const bedrooms = ["1", "2", "3", "4", "5", "6 or more"];

export function ValuationForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<typeof empty>>({});
  const [done, setDone] = useState(false);
  const bind = (key: keyof typeof empty) => ({ value: values[key], error: errors[key], onChange: (value: string) => setValues({ ...values, [key]: value }) });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = collectErrors<typeof empty>({ name: checkName(values.name), email: checkEmail(values.email), phone: checkPhone(values.phone) });
    setErrors(found);
    const [first] = Object.keys(found);
    if (first) event.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
    else setDone(true);
  };

  if (done) {
    return (
      <div className="bg-white p-6 sm:p-12">
        <DemoResult title={`Thank you, ${values.name.trim().split(" ")[0]}`} onReset={() => { setValues(empty); setDone(false); }} resetLabel="Value another home">
          <p>
            Your request reads: {values.type.toLowerCase()} in {values.area}, {values.bedrooms} {values.bedrooms === "1" ? "bedroom" : "bedrooms"}. In a real agency, this is where an advisor would call to arrange the visit.
          </p>
        </DemoResult>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-6 bg-white p-6 sm:p-12">
      <div className="grid items-start gap-x-4 gap-y-6 sm:grid-cols-2">
        <TextField label="Full name" name="name" autoComplete="name" placeholder="Sofia Almeida" {...bind("name")} />
        <TextField label="Email" name="email" type="email" autoComplete="email" placeholder="sofia@email.com" {...bind("email")} />
        <TextField label="Phone" name="phone" type="tel" autoComplete="tel" placeholder="+351 912 000 000" {...bind("phone")} />
        <SelectField label="Area" options={toOptions(locations)} {...bind("area")} />
        <SelectField label="Property type" options={toOptions(homeTypes)} {...bind("type")} />
        <SelectField label="Bedrooms" options={toOptions(bedrooms)} {...bind("bedrooms")} />
        <TextArea label="Tell us about the home" placeholder="Third floor with a river view, renovated in 2019…" className="sm:col-span-2" {...bind("about")} />
      </div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-small text-muted">We reply within one working day.</p>
        <Button type="submit" className="max-sm:px-4">
          Request my valuation
        </Button>
      </div>
    </form>
  );
}
