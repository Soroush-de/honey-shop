export function CheckoutBreadcrumb({ step }: { step: 1 | 2 | 3 }) {
  const steps = [
    { n: 1, label: "اطلاعات" },
    { n: 2, label: "تأیید" },
    { n: 3, label: "ثبت شد" },
  ] as const;

  return (
    <nav aria-label="مراحل خرید" className="flex items-center gap-2 text-sm">
      {steps.map((s, i) => (
        <span key={s.n} className="flex items-center gap-2">
          {i > 0 && <span className="text-brown-soft/40" aria-hidden>←</span>}
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
              s.n < step
                ? "bg-brown text-cream"
                : s.n === step
                ? "bg-honey text-brown"
                : "bg-cream-2 text-brown-soft"
            }`}
          >
            {s.n}
          </span>
          <span className={s.n === step ? "font-bold text-brown" : "text-brown-soft"}>
            {s.label}
          </span>
        </span>
      ))}
    </nav>
  );
}
