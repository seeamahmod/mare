import { useState, type FormEvent } from "react";
import { checkEmail } from "../lib/validate";
import { Button } from "./ui";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const error = checkEmail(email);
    setInvalid(Boolean(error));
    setMessage(error ?? "Demo form: that email looks right, but nothing was sent and you are not on a list.");
  };

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-3">
      <div className="flex gap-2">
        <input
          type="email"
          autoComplete="email"
          aria-label="Your email for new listings"
          aria-invalid={invalid || undefined}
          aria-describedby="newsletter-message"
          placeholder="Your email for new listings"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="min-h-[52px] min-w-0 flex-1 border-2 border-white/30 bg-transparent px-4 placeholder:text-rose focus:border-white focus:outline-none"
        />
        <Button type="submit" variant="light" className="max-sm:px-5">
          Join
        </Button>
      </div>
      <p id="newsletter-message" role="status" className="text-small empty:hidden">
        {message}
      </p>
    </form>
  );
}
