import { useState, type FormEvent, type ReactNode } from "react";
import { homes } from "../data/homes";
import { longDate } from "../lib/calendar";
import { checkEmail, checkName, collectErrors, type Errors } from "../lib/validate";
import { Calendar } from "./Calendar";
import { DemoResult } from "./DemoResult";
import { Choice, SelectField, TextField } from "./Fields";
import { PinIcon, VideoIcon } from "./icons";
import { Img } from "./Img";
import { Button } from "./ui";

const times = ["9:30", "11:00", "12:30", "14:30", "16:00", "17:30"];
type Mode = "person" | "video";
type Details = { home: string; date: string; time: string; name: string; email: string };

const Step = ({ number, title, children }: { number: string; title: string; children: ReactNode }) => (
  <section className="grid gap-6 border-t-2 border-wine py-10 sm:grid-cols-[80px_1fr]">
    <span aria-hidden="true" className="font-display text-[44px] leading-none font-medium text-wine italic">{number}</span>
    <div className="flex min-w-0 flex-col gap-6">
      <h2 className="title-lg">{title}</h2>
      {children}
    </div>
  </section>
);

const Problem = ({ children }: { children?: string }) => (children ? <p className="text-small text-[#b3261e]">{children}</p> : null);

export function ViewingPlanner({ initialHome, initialMode }: { initialHome: string; initialMode: Mode }) {
  const start: Details = { home: initialHome, date: "", time: "", name: "", email: "" };
  const [mode, setMode] = useState<Mode>(initialMode);
  const [details, setDetails] = useState(start);
  const [errors, setErrors] = useState<Errors<Details>>({});
  const [done, setDone] = useState(false);
  const home = homes.find((item) => item.slug === details.home) ?? homes[0];
  const set = (key: keyof Details) => (value: string) => {
    setDetails({ ...details, [key]: value });
    setErrors({ ...errors, [key]: undefined });
  };
  const when = details.date ? `${longDate(details.date)}${details.time && ` at ${details.time}`}` : "Choose a day and time";
  const how = mode === "video" ? "Live video tour" : "Visit in person";

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = collectErrors<Details>({
      date: details.date ? undefined : "Please choose a day.",
      time: details.time ? undefined : "Please choose a time.",
      name: checkName(details.name),
      email: checkEmail(details.email),
    });
    setErrors(found);
    if (!Object.keys(found).length) setDone(true);
  };

  if (done) {
    return (
      <div className="max-w-[640px] bg-blush p-6 sm:p-12">
        <DemoResult title="Your viewing, on paper" onReset={() => { setDetails(start); setDone(false); }} resetLabel="Plan another viewing">
          <p>
            {how}: {home.title}, {home.area}. {when}, Lisbon time.
          </p>
          <p>No appointment exists, because this is a concept site.</p>
        </DemoResult>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-20">
      <div>
        <Step number="01" title="Which home, and how?">
          <SelectField label="Home" value={details.home} onChange={set("home")} options={homes.map((item) => ({ value: item.slug, label: `${item.title}, ${item.area}` }))} />
          <Choice
            legend="Type of viewing"
            name="viewing-mode"
            value={mode}
            onChange={setMode}
            options={[
              { value: "person", label: <><PinIcon /> In person</> },
              { value: "video", label: <><VideoIcon /> Live by video</> },
            ]}
          />
          <p className="text-body text-muted">
            {mode === "video" ? "We call from the street and walk the whole home with you, about 40 minutes. Ask us to open anything." : "Allow an hour. We meet at the front door, and children and tape measures are welcome."}
          </p>
        </Step>
        <Step number="02" title="When suits you?">
          <div className="max-w-[460px]">
            <Calendar value={details.date} onChange={set("date")} />
          </div>
          <Problem>{errors.date}</Problem>
          <fieldset>
            <legend className="mb-3 text-tiny caps text-muted">Time, Lisbon</legend>
            <div className="grid max-w-[460px] grid-cols-3 gap-2">
              {times.map((time) => (
                <button key={time} type="button" aria-pressed={details.time === time} onClick={() => set("time")(time)} className="min-h-12 border-2 border-line font-medium transition-colors hover:border-wine aria-pressed:border-wine aria-pressed:bg-wine aria-pressed:text-white">
                  {time}
                </button>
              ))}
            </div>
          </fieldset>
          <Problem>{errors.time}</Problem>
        </Step>
        <Step number="03" title="Who should we expect?">
          <div className="grid items-start gap-4 sm:grid-cols-2">
            <TextField label="Full name" name="name" autoComplete="name" value={details.name} onChange={set("name")} error={errors.name} />
            <TextField label="Email" name="email" type="email" autoComplete="email" value={details.email} onChange={set("email")} error={errors.email} />
          </div>
        </Step>
      </div>
      <aside aria-label="Your viewing" className="flex flex-col bg-blush lg:sticky lg:top-28 lg:self-start">
        <Img name={home.photos[0].image} alt={home.photos[0].alt} position={home.photos[0].position} sizes="(min-width: 1024px) 400px, 100vw" className="h-[240px] w-full" />
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div>
            <p className="text-tiny caps text-wine">{how}</p>
            <p className="title-md mt-2">{home.title}</p>
            <p className="mt-1 text-small text-muted">{home.area}, {home.location}</p>
          </div>
          <p className="border-t-2 border-wine/20 pt-4 font-semibold" aria-live="polite">{when}</p>
          <Button type="submit">Request viewing</Button>
          {Object.values(errors).some(Boolean) && <p role="alert" className="text-small text-[#b3261e]">Something is missing. Look for the red notes in the steps.</p>}
        </div>
      </aside>
    </form>
  );
}
