import { useState } from "react";

function Reviews() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    rating: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Nama wajib diisi.";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Masukkan email yang valid.";
    }

    if (!form.rating) {
      newErrors.rating = "Silakan pilih rating.";
    }

    if (form.message.trim().length < 10) {
      newErrors.message = "Ulasan minimal 10 karakter.";
    }

    setErrors(newErrors);
    setSuccess("");

    if (Object.keys(newErrors).length === 0) {
      setSuccess("Terima kasih! Ulasan berhasil dikirim.");
      setForm({
        name: "",
        email: "",
        rating: "",
        message: "",
      });
    }
  }

  return (
    <main className="reviews-page">
      <section className="page-heading">
        <h1>Bagikan Ulasanmu</h1>
        <p>Ceritakan pengalamanmu menggunakan PinkMart.</p>
      </section>

      <form className="review-form" onSubmit={handleSubmit}>
        <label>Nama Lengkap</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Masukkan nama kamu"
        />
        {errors.name && <small>{errors.name}</small>}

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="nama@email.com"
        />
        {errors.email && <small>{errors.email}</small>}

        <label>Rating</label>
        <select
          name="rating"
          value={form.rating}
          onChange={handleChange}
        >
          <option value="">Pilih rating</option>
          <option value="5">5 - Sangat Puas</option>
          <option value="4">4 - Puas</option>
          <option value="3">3 - Cukup</option>
          <option value="2">2 - Kurang</option>
          <option value="1">1 - Tidak Puas</option>
        </select>
        {errors.rating && <small>{errors.rating}</small>}

        <label>Ulasan</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tulis pengalaman kamu..."
          rows="5"
        />
        {errors.message && <small>{errors.message}</small>}

        <button type="submit">Kirim Ulasan</button>

        {success && <p className="success-message">{success}</p>}
      </form>
    </main>
  );
}

export default Reviews;

