import { DeviceArt } from "@/components/ui/device-art";
import { TextLink } from "@/components/ui/text-link";
import { devices } from "@/content/devices";

export function DevicesSection() {
  return (
    <section className="section bg-mist">
      <div className="wrap">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="display-2 max-w-[16ch]">Which radio do you have?</h2>
          <p className="max-w-[46ch] text-lg leading-relaxed text-slate-deep">
            The car matters less than the receiver inside it. Find yours, and the rest gets easier.
          </p>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-(--radius-panel) border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {devices.map((device) => (
            <li key={device.kind} className="bg-white p-7">
              <DeviceArt kind={device.kind} className="h-32 w-full" />
              <h3 className="mt-6 text-xl leading-snug font-bold tracking-[-0.015em]">{device.title}</h3>
              <p className="mt-2 leading-relaxed text-slate">{device.summary}</p>
            </li>
          ))}
        </ul>
        <TextLink href="/radio-devices" className="mt-6">
          Find your radio and its ID
        </TextLink>
      </div>
    </section>
  );
}
