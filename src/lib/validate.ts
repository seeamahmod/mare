export type Errors<T> = Partial<Record<keyof T, string>>;

export const checkName = (value: string) => (value.trim().length < 2 ? "Please enter your name." : undefined);
export const checkEmail = (value: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? undefined : "Please enter an email like sofia@email.com.");
export const checkPhone = (value: string) => (value.replace(/\D/g, "").length < 7 ? "Please enter a phone number with its country code." : undefined);
export const checkMessage = (value: string) => (value.trim().length < 10 ? "Please write a sentence or two." : undefined);

/** Drops the fields that passed, so an empty object means the form is fine. */
export const collectErrors = <T extends object>(checks: Errors<T>) =>
  Object.fromEntries(Object.entries(checks).filter(([, message]) => message)) as Errors<T>;
