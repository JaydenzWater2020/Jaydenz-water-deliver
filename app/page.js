export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#f0f7ff",
      padding: "30px",
      fontFamily: "Arial",
      textAlign: "center"
    }}>
      <h1 style={{color: "#0875c9"}}>
        JAYDENZ WATER
      </h1>

      <h2>Water Delivery Service</h2>

      <p>Fresh water delivered to your home and office.</p>

      <div style={{
        background: "white",
        padding: "25px",
        borderRadius: "15px",
        maxWidth: "400px",
        margin: "30px auto"
      }}>
        <h2>BND 7 / Bottle</h2>
        <p>Minimum order: 3 bottles per month</p>
        <p>Home & Office Delivery</p>
        <p>Empty bottle replacement available</p>
        <button style={{
          background: "#0875c9",
          color: "white",
          padding: "14px 25px",
          border: "none",
          borderRadius: "8px"
        }}>
          Order Water
        </button>
      </div>

      <p>Cash on Delivery or Advance Transfer</p>
      <p>© Jaydenz Water</p>
    </main>
  );
}
