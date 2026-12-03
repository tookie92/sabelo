import Image from "next/image";

const ROW_A_IMAGES = [
  "https://chudada.club/IMG_9132.jpg",
  "https://chudada.club/IMG_8327.jpg",
  "https://chudada.club/IMG_1860.jpg",
  "https://chudada.club/IMG_9213.jpg",
  "https://chudada.club/IMG_8310.jpg",
  "https://chudada.club/IMG_9685.jpg",
  "https://chudada.club/IMG_6859.jpg",
  "https://chudada.club/IMG_9301.jpg",
  "https://chudada.club/IMG_1877.jpg",
  "https://chudada.club/IMG_9187.jpg",
];

const ROW_B_IMAGES = [
  "https://chudada.club/IMG_9135.jpg",
  "https://chudada.club/IMG_8330.jpg",
  "https://chudada.club/IMG_1861.jpg",
  "https://chudada.club/IMG_9218.jpg",
  "https://chudada.club/IMG_8328.jpg",
  "https://chudada.club/IMG_9692.jpg",
  "https://chudada.club/IMG_6931.jpg",
  "https://chudada.club/IMG_9133.jpg",
  "https://chudada.club/IMG_1943.jpg",
  "https://chudada.club/IMG_8344.jpg",
  "https://chudada.club/IMG_9083.jpg",
];

export function CampaignStrip() {
  return (
    <section className="home-strip" aria-label="Campaign gallery">
      {/* Row A - scrolls left */}
      <div className="home-strip__row home-strip__row--a">
        {ROW_A_IMAGES.map((src) => (
          <div key={`a-1-${src}`} className="home-strip__cell">
            <Image
              src={src}
              alt=""
              fill
              sizes="300px"
              className="object-cover"
            />
          </div>
        ))}
        {ROW_A_IMAGES.map((src) => (
          <div
            key={`a-2-${src}`}
            className="home-strip__cell"
            data-dup="true"
            aria-hidden="true"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="300px"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Row B - scrolls right */}
      <div className="home-strip__row home-strip__row--b">
        {ROW_B_IMAGES.map((src) => (
          <div key={`b-1-${src}`} className="home-strip__cell">
            <Image
              src={src}
              alt=""
              fill
              sizes="300px"
              className="object-cover"
            />
          </div>
        ))}
        {ROW_B_IMAGES.map((src) => (
          <div
            key={`b-2-${src}`}
            className="home-strip__cell"
            data-dup="true"
            aria-hidden="true"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="300px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
