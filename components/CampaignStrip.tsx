import Image from "next/image";

const ROW_A_IMAGES = [
  "/sabelo/_CZY8049.jpeg",
  "/sabelo/_CZY8157.jpeg",
  "/sabelo/_CZY8161.jpeg",
  "/sabelo/DSC05014.JPG", 
  "/sabelo/_CZY8049.jpeg",
  "/sabelo/_CZY8161.jpeg",
  "/sabelo/_CZY8161.jpeg",
  "/sabelo/_CZY8157.jpeg",
  "/sabelo/_CZY8161.jpeg",
  "/sabelo/DSC05014.JPG", 
];

const ROW_B_IMAGES = [
  "/sabelo/herodeux.jpeg",
  "/sabelo/_CZY7971copy.jpeg",
  "/sabelo/_CZY8208.jpeg",
  "/sabelo/_CZY8204.jpeg",
  "/sabelo/_CZY7971.jpeg",
  "/sabelo/herodeux.jpeg",
  "/sabelo/_CZY7971copy.jpeg",
  "/sabelo/_CZY7971.jpeg",
  "/sabelo/_CZY8204.jpeg",
  "/sabelo/_CZY8208.jpeg",
 
  
];

export function CampaignStrip() {
  return (
    <section className="home-strip mt-0" aria-label="Campaign gallery">
      
      {/* Row A - scrolls left */}
      <div className="home-strip__row home-strip__row--a">
        {ROW_A_IMAGES.map((src, i) => (
          <div key={`a-1-${i}-${src}`} className="home-strip__cell">
            <Image
              src={src}
              alt=""
              fill
              sizes="300px"
              className="object-cover"
            />
          </div>
        ))}
        {ROW_A_IMAGES.map((src, i) => (
          <div
            key={`a-2-${i}-${src}`}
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
        {ROW_B_IMAGES.map((src, i) => (
          <div key={`b-1-${i}-${src}`} className="home-strip__cell">
            <Image
              src={src}
              alt=""
              fill
              sizes="300px"
              className="object-cover"
            />
          </div>
        ))}
        {ROW_B_IMAGES.map((src, i) => (
          <div
            key={`b-2-${i}-${src}`}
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
