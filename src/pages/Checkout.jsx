
import { useState } from "react";
import { Link } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";

function Checkout() {
  const { cart, cartTotal, removeFromCart } = useProductContext();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "",
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (cart.length === 0) {
      setError("Keranjang belanja masih kosong.");
      return;
    }

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.address.trim() ||
      !form.payment
    ) {
      setError("Semua data wajib diisi.");
      return;
    }

    setError("");
    setSuccess(true);
  }

  function finishOrder() {
    cart.forEach((item) => removeFromCart(item.id));
  }

  if (success) {
    return (
      <main className="checkout-page">
        <div className="order-success">
          <h1>Pesanan Berhasil! 💗</h1>
          <p>Terima kasih sudah berbelanja di PinkMart.</p>
          <p>Nama: {form.name}</p>
          <p>Total pembayaran: ${cartTotal.toFixed(2)}</p>
          <p className="demo-note">
            Ini merupakan simulasi checkout, bukan pembayaran sungguhan.
          </p>
          <Link to="/" onClick={finishOrder}>
            Kembali Belanja
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <section className="page-heading">
        <h1>Checkout</h1>
        <p>Lengkapi informasi pengiriman pesananmu.</p>
      </section>

      <form className="review-form" onSubmit={handleSubmit}>
        <label>Nama Lengkap</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nama penerima"
        />

        <label>Nomor Telepon</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="08xxxxxxxxxx"
        />

        <label>Alamat Pengiriman</label>
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Masukkan alamat lengkap"
          rows="4"
        />

        <label>Metode Pembayaran</label>
        <select
          name="payment"
          value={form.payment}
          onChange={handleChange}
        >
          <option value="">Pilih pembayaran</option>
          <option value="Transfer Bank">Transfer Bank</option>
          <option value="COD">Cash on Delivery (COD)</option>
          <option value="E-Wallet">E-Wallet</option>
        </select>

        <h3>Total: ${cartTotal.toFixed(2)}</h3>

        {error && <small>{error}</small>}

        <button type="submit">Buat Pesanan</button>
      </form>
    </main>
  );
}

export default Checkout;
