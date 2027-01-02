// Tells the owner about a booking that arrives while the app is running.
import type { Booking } from "./data";
import { serviceName } from "./format";

const SEEN = "qs-office-seen";
let audio: AudioContext | undefined;

/** Browsers only play sound after a tap, so this is called from one. */
export function unlockSound() {
  audio ??= new AudioContext();
  void audio.resume();
}

export function playAlert() {
  if (!audio) return;
  const start = audio.currentTime;
  [880, 1175, 880, 1175, 1568].forEach((frequency, i) => {
    const tone = audio!.createOscillator();
    const volume = audio!.createGain();
    const at = start + i * 0.22;
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0.25, at);
    volume.gain.exponentialRampToValueAtTime(0.001, at + 0.2);
    tone.connect(volume).connect(audio!.destination);
    tone.start(at);
    tone.stop(at + 0.2);
  });
  navigator.vibrate?.([300, 150, 300]);
}

export const canNotify = () => "Notification" in window;

export async function askToNotify() {
  unlockSound();
  return canNotify() ? await Notification.requestPermission() : "denied";
}

/** Website bookings not seen on this phone before. The first run only takes note. */
export function newArrivals(bookings: Booking[]) {
  const stored = localStorage.getItem(SEEN);
  const seen = new Set<string>(stored ? (JSON.parse(stored) as string[]) : []);
  const fresh = stored
    ? bookings.filter((b) => b.source === "website" && b.status === "pending" && !seen.has(b.id))
    : [];
  localStorage.setItem(SEEN, JSON.stringify(bookings.map((b) => b.id)));
  return fresh;
}

export async function announce(booking: Booking) {
  playAlert();
  if (!canNotify() || Notification.permission !== "granted") return;
  const registration = await navigator.serviceWorker?.getRegistration();
  await registration?.showNotification("New booking", {
    body: `${booking.customer_name} · ${serviceName(booking.category_slug)}`,
    icon: "/icons/icon-192.png",
    tag: booking.id,
    data: { path: `/#/b/${booking.id}` },
  });
}
