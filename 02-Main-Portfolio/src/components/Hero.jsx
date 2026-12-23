function Hero({ name, role }) {
  return (
    <section className="hero">
      <h1>Hello, I'm {name}!</h1>
      <p>{role}</p>
    </section>
  );
}

export default Hero;