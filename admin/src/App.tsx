import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CalendarCheck, IndianRupee, Menu, Users } from "lucide-react";
import { errorMessage } from "../../src/lib/validation";
import { announce, newArrivals, unlockSound } from "./alerts";
import { db, isOffice, loadData, type Booking as BookingRow, type Data } from "./data";
import { isNew } from "./format";
import { Booking } from "./screens/Booking";
import { Bookings } from "./screens/Bookings";
import { Login } from "./screens/Login";
import { Money } from "./screens/Money";
import { Customers, Enquiries, More, Services } from "./screens/More";
import { NewBooking } from "./screens/NewBooking";
import { ProviderPage, Providers } from "./screens/Providers";
import { StoreContext, go } from "./ui";

const subscribe = (notify: () => void) => {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
};

const NAV = [
  { path: "", label: "Bookings", Icon: CalendarCheck },
  { path: "providers", label: "Providers", Icon: Users },
  { path: "money", label: "Money", Icon: IndianRupee },
  { path: "more", label: "More", Icon: Menu },
];

export function App() {
  // undefined while the saved session is read, null when signed out.
  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const { data } = db.auth.onAuthStateChange((_event, session) =>
      setUserId(session?.user.id ?? null),
    );
    window.addEventListener("pointerdown", unlockSound, { once: true });
    return () => data.subscription.unsubscribe();
  }, []);

  if (userId === undefined) return <p className="loading">Opening…</p>;
  if (userId === null) return <Login notice={notice} />;
  return (
    <Office
      key={userId}
      userId={userId}
      refuse={() => {
        setNotice("This account is not the office account.");
        void db.auth.signOut();
      }}
    />
  );
}

function Office({ userId, refuse }: { userId: string; refuse: () => void }) {
  const hash = useSyncExternalStore(subscribe, () => location.hash);
  const [data, setData] = useState<Data>();
  const [failed, setFailed] = useState("");
  const [toast, setToast] = useState<{ text: string; bad?: boolean }>();
  const [arrived, setArrived] = useState<BookingRow>();
  const [busy, setBusy] = useState(false);
  const allowed = useRef(false);
  const refused = useRef(refuse);
  refused.current = refuse;

  const refresh = useCallback(async () => {
    try {
      if (!allowed.current) {
        if (!(await isOffice(userId))) return refused.current();
        allowed.current = true;
      }
      const next = await loadData();
      setData(next);
      setFailed("");
      const [first] = newArrivals(next.bookings);
      if (first) {
        setArrived(first);
        void announce(first);
      }
      const waiting = next.bookings.filter((b) => isNew(b.status)).length;
      void (waiting ? navigator.setAppBadge?.(waiting) : navigator.clearAppBadge?.());
    } catch (error) {
      setFailed(errorMessage(error));
    }
  }, [userId]);

  useEffect(() => {
    void refresh();
    const timer = setInterval(() => void refresh(), 20_000);
    const again = () => {
      if (!document.hidden) void refresh();
    };
    document.addEventListener("visibilitychange", again);
    window.addEventListener("online", again);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", again);
      window.removeEventListener("online", again);
    };
  }, [refresh]);

  useEffect(() => {
    const open = (event: MessageEvent<{ path?: string }>) => {
      if (event.data?.path) location.href = event.data.path;
    };
    navigator.serviceWorker?.addEventListener("message", open);
    return () => navigator.serviceWorker?.removeEventListener("message", open);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(undefined), toast.bad ? 6000 : 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const run = useCallback(
    async (work: () => Promise<unknown>, done?: string) => {
      setBusy(true);
      try {
        await work();
        await refresh();
        if (done) setToast({ text: done });
        return true;
      } catch (error) {
        setToast({ text: errorMessage(error), bad: true });
        return false;
      } finally {
        setBusy(false);
      }
    },
    [refresh],
  );

  const [, page = "", id = ""] = hash.split("/");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [hash]);

  if (!data)
    return (
      <div className="loading">
        <p>{failed || "Loading bookings…"}</p>
        {failed && (
          <>
            <button type="button" className="btn btn-primary" onClick={() => void refresh()}>
              Try again
            </button>
            <button type="button" className="link" onClick={() => void db.auth.signOut()}>
              Log out
            </button>
          </>
        )}
      </div>
    );

  const screen =
    page === "b" ? (
      <Booking id={id} />
    ) : page === "new" ? (
      <NewBooking />
    ) : page === "providers" ? (
      <Providers />
    ) : page === "p" ? (
      <ProviderPage id={id} />
    ) : page === "money" ? (
      <Money />
    ) : page === "more" ? (
      <More />
    ) : page === "services" ? (
      <Services />
    ) : page === "customers" ? (
      <Customers />
    ) : page === "enquiries" ? (
      <Enquiries />
    ) : (
      <Bookings />
    );

  return (
    <StoreContext.Provider value={{ data, userId, run, busy }}>
      {failed && (
        <p className="offline" role="status">
          Could not refresh. Showing what was last loaded.
        </p>
      )}
      {arrived && (
        <div className="arrived" role="alert">
          <button
            type="button"
            onClick={() => {
              setArrived(undefined);
              go(`/b/${arrived.id}`);
            }}
          >
            <strong>New booking</strong> {arrived.customer_name}. Tap to open.
          </button>
          <button type="button" aria-label="Dismiss" onClick={() => setArrived(undefined)}>
            ✕
          </button>
        </div>
      )}
      {screen}
      {NAV.some((n) => n.path === page) && (
        <nav className="nav" aria-label="Main">
          {NAV.map(({ path, label, Icon }) => (
            <a key={label} href={`#/${path}`} aria-current={page === path ? "page" : undefined}>
              <Icon size={22} aria-hidden="true" />
              {label}
            </a>
          ))}
        </nav>
      )}
      {toast && (
        <p className={toast.bad ? "toast toast-bad" : "toast"} role="status">
          {toast.text}
        </p>
      )}
    </StoreContext.Provider>
  );
}
