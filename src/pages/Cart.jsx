import { Link } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useProductContext();

  return (
    <main className="cart-page">
      <section className="page-heading">
        <h1>Keranjang Belanja</h1>
        <p>Periksa produk pilihanmu sebelum checkout.</p>
      </section>

      {cart.length === 0 ? (
        <div className="empty-favorites">
          <h2>Keranjang Masih Kosong</h2>
          <p>Yuk, pilih produk favoritmu!</p>
          <Link to="/">Mulai Belanja</Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />

                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <p>${item.price.toFixed(2)}</p>

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity === 1}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-cart-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Hapus
                  </button>
                </div>

                <strong>
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Ringkasan Belanja</h2>
            <p>
              Total Belanja:
              <strong> ${cartTotal.toFixed(2)}</strong>
            </p>

            <Link to="/checkout" className="checkout-button">
              Lanjut Checkout
            </Link>
          </div>
        </>
      )}
    </main>
  );
}

export default Cart;