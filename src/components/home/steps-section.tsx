const steps = [
  { title: "Tell us what you see", text: "Call, or send the short form. Include the car, the message on the screen and what you have tried." },
  { title: "We read it and reply", text: "Someone on our team goes through your request and answers by phone or email, whichever you picked." },
  { title: "You get a next step", text: "We explain the likely cause, what to check and exactly what to ask your provider or installer." },
];

/** Three stops along a tuning dial. */
export function StepsSection() {
  return (
    <section className="section on-navy bg-navy text-white/80">
      <div className="wrap">
        <h2 className="display-2 max-w-[18ch] text-white!">From “it’s not working” to a plan</h2>
        <div
          aria-hidden
          className="mt-14 hidden h-5 bg-[repeating-linear-gradient(90deg,var(--color-navy-line)_0_2px,transparent_2px_1.5rem)] lg:block"
        />
        <ol className="mt-10 grid gap-10 lg:mt-0 lg:grid-cols-3 lg:gap-12">
          {steps.map((step, index) => (
            <li key={step.title} className="relative max-lg:border-l-2 max-lg:border-amber max-lg:pl-6 lg:pt-10">
              <span aria-hidden className="absolute -top-8 left-0 hidden h-14 w-0.5 bg-amber lg:block" />
              <h3 className="display-3 text-white!">
                <span className="text-amber">{index + 1}.</span> {step.title}
              </h3>
              <p className="mt-3 max-w-[40ch] leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
