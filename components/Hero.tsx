import Image from "next/image";

const HERO_IMAGE = "/sabelo/Heroone.jpeg";
const LOGO_IMAGE = "/sabelo_fin.svg";

export function Hero() {
  return (
    <section className="home-hero" aria-label="Featured campaign">
      <div className="home-hero__pane">
        <Image
          src={HERO_IMAGE}
          alt="Sabelo campaign editorial look"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="home-hero__mark relative">
        <h1 aria-label="sabelo">
          <Image
            src={LOGO_IMAGE}
            alt="sabelo"
            width={960}
            height={929}
            priority
            sizes="(max-width: 768px) 160px, 480px"
            className="h-[clamp(10rem,40vw,30rem)] w-auto "
          />
        </h1>
      </div>
    </section>
  );
}
