const TRUST_ITEMS = [
  {
    title: "Made in Vietnam",
    body: "Designed by sabelo, made in Vietnam.",
  },
  {
    title: "Worldwide shipping",
    body: "We ship within Vietnam and internationally. Shipping is calculated at checkout.",
  },
  {
    title: "Payment",
    body: "Bank transfer or Wise.",
  },
];

export function TrustBar() {
  return (
    <section className="home-trust" aria-label="Store highlights">
      {TRUST_ITEMS.map((item) => (
        <div key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </section>
  );
}
