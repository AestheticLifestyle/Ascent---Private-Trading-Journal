// ──────────────────────────────────────────────────────────────
// TOAST STORE
// Module-level pub/sub so non-component code (e.g. localStorage
// save helpers defined outside React) can still surface feedback
// to the user. Components subscribe via the <Toaster/> renderer.
// ──────────────────────────────────────────────────────────────

const listeners = new Set();
let toasts = [];
let nextId = 1;

const notify = () => {
  for (const fn of listeners) fn(toasts);
};

export const toast = {
  show(msg, type = "info", duration = 3500) {
    const id = nextId++;
    toasts = [...toasts, { id, msg, type }];
    notify();
    if (duration > 0) setTimeout(() => toast.dismiss(id), duration);
    return id;
  },
  success(msg, duration) {
    return toast.show(msg, "success", duration);
  },
  error(msg, duration) {
    return toast.show(msg, "error", duration ?? 6000);
  },
  info(msg, duration) {
    return toast.show(msg, "info", duration);
  },
  dismiss(id) {
    toasts = toasts.filter((t) => t.id !== id);
    notify();
  },
};

export const subscribe = (fn) => {
  listeners.add(fn);
  fn(toasts);
  return () => listeners.delete(fn);
};
