import { createContext, useContext, useState, type ReactNode } from "react";
import { ArrowLeft, Phone, MessageCircle } from "lucide-react";
import type { Data, Status } from "./data";
import { STATUS_LABEL, telHref, whatsappHref } from "./format";

type Store = {
  data: Data;
  userId: string;
  /** Runs a change, reloads, and says how it went. Returns false if it failed. */
  run: (work: () => Promise<unknown>, done?: string) => Promise<boolean>;
  busy: boolean;
};

export const StoreContext = createContext<Store | null>(null);

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("Missing store");
  return store;
}

export const go = (path: string) => {
  location.hash = path;
};

export function Header({
  title,
  back,
  children,
}: {
  title: string;
  back?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className="bar">
      {back && (
        <button className="bar-back" type="button" aria-label="Back" onClick={() => history.back()}>
          <ArrowLeft size={22} />
        </button>
      )}
      <h1>{title}</h1>
      {children}
    </header>
  );
}

export function Pill({ status }: { status: Status }) {
  return <span className={`pill pill-${status}`}>{STATUS_LABEL[status]}</span>;
}

export function Contact({ phone, text }: { phone: string; text?: string }) {
  return (
    <div className="contact">
      <a className="btn" href={telHref(phone)}>
        <Phone size={18} aria-hidden="true" /> Call
      </a>
      <a className="btn btn-wa" href={whatsappHref(phone, text)} target="_blank" rel="noreferrer">
        <MessageCircle size={18} aria-hidden="true" /> WhatsApp
      </a>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="empty">{children}</p>;
}

/** A button that asks for a second tap before doing something that cannot be undone. */
export function ConfirmButton({
  label,
  confirm,
  onConfirm,
  disabled,
}: {
  label: string;
  confirm: string;
  onConfirm: () => void;
  disabled?: boolean;
}) {
  const [armed, setArmed] = useState(false);
  return (
    <button
      type="button"
      className={`btn ${armed ? "btn-danger" : "btn-quiet"}`}
      disabled={disabled}
      onBlur={() => setArmed(false)}
      onClick={(e) => {
        if (armed) onConfirm();
        else e.currentTarget.focus();
        setArmed(!armed);
      }}
    >
      {armed ? confirm : label}
    </button>
  );
}
