import React from "react";

type BaseProps = {
  label: string;
  name: string;
  required?: boolean;
};

type InputProps = BaseProps & {
  type?: "text" | "email" | "tel";
  placeholder?: string;
};

type TextareaProps = BaseProps & {
  type: "textarea";
  placeholder?: string;
  rows?: number;
};

type SelectProps = BaseProps & {
  type: "select";
  options: string[];
};

type CheckboxProps = BaseProps & {
  type: "checkbox";
  children: React.ReactNode;
};

type Props = InputProps | TextareaProps | SelectProps | CheckboxProps;

const inputClass =
  "bg-white border border-[var(--border)] focus:border-navy/40 outline-none " +
  "font-body text-sm font-light text-ink py-4 px-5 rounded-none w-full " +
  "placeholder:text-muted/50 transition-colors duration-200 appearance-none";

const labelClass =
  "font-body text-[10px] font-medium uppercase tracking-[0.14em] text-muted/70 mb-1.5 block";

export default function Field(props: Props) {
  if (props.type === "checkbox") {
    return (
      <label className="flex gap-3 items-start cursor-pointer">
        <input
          type="checkbox"
          name={props.name}
          required={props.required}
          className="mt-1 flex-shrink-0 accent-navy"
          style={{ accentColor: "var(--navy)" }}
        />
        <span className="font-body text-xs font-light text-muted/70 leading-relaxed">
          {props.children}
        </span>
      </label>
    );
  }

  if (props.type === "select") {
    return (
      <div className="flex flex-col">
        <label htmlFor={props.name} className={labelClass}>
          {props.label}
        </label>
        <div className="relative">
          <select
            id={props.name}
            name={props.name}
            required={props.required}
            className={inputClass + " pr-10"}
            defaultValue=""
          >
            <option value="" disabled>
              Seleziona un servizio…
            </option>
            {props.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {/* Chevron custom */}
          <svg
            className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
            width="12" height="8" viewBox="0 0 12 8" fill="none"
          >
            <path d="M1 1L6 6L11 1" stroke="#1e2e4f" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    );
  }

  if (props.type === "textarea") {
    return (
      <div className="flex flex-col">
        <label htmlFor={props.name} className={labelClass}>
          {props.label}
        </label>
        <textarea
          id={props.name}
          name={props.name}
          required={props.required}
          placeholder={props.placeholder}
          rows={props.rows ?? 5}
          className={inputClass + " resize-vertical min-h-[120px]"}
        />
      </div>
    );
  }

  // default: input text/email/tel
  return (
    <div className="flex flex-col">
      <label htmlFor={props.name} className={labelClass}>
        {props.label}
      </label>
      <input
        id={props.name}
        name={props.name}
        type={props.type ?? "text"}
        required={props.required}
        placeholder={props.placeholder}
        className={inputClass}
      />
    </div>
  );
}