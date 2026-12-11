// Shared classes for the login and register forms.

export const inputClass =
  "h-12 w-full rounded-xl border border-border bg-surface px-4 text-base text-foreground outline-none sm:text-[15px] transition-[border-color,box-shadow] duration-200 placeholder:text-muted/60 focus:border-primary focus:ring-3 focus:ring-primary/15";

export const labelClass = "text-sm";

export const submitClass =
  "mt-1.5 inline-flex h-12 w-full items-center justify-center rounded-full bg-primary px-5 text-[15px] font-medium text-button-foreground transition-opacity duration-200 hover:opacity-90 disabled:opacity-60";

export const errorClass =
  "rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-700";

export const successClass =
  "rounded-xl border border-primary/40 bg-primary/10 px-3.5 py-2.5 text-sm text-foreground";
