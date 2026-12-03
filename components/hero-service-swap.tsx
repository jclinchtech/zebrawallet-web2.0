import { publicServices } from "@/lib/services";

const services = [
  ...publicServices.map(({ label }) => label),
];

export function HeroServiceSwap() {
  return (
    <>
      <span className="hero-service-swap" aria-hidden="true">
        {services.map((service) => (
          <span className="hero-service-swap__item" key={service}>
            {service}
          </span>
        ))}
      </span>
      <span className="hero-service-swap__accessible">
        Services include {services.join(", ").replace(/, ([^,]*)$/, " and $1")}.
      </span>
    </>
  );
}
