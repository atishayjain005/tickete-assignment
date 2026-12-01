import Navbar from "./components/Navbar/Navbar";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import PaymentDetails from "./sections/payment-details";
import Faq from "./sections/faq";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to checkout demo</a>
      <Navbar />
      <main id="main-content">
        <aside className="container mx-auto px-4 pt-6" aria-label="Demo notice">
          <p className="border rounded-2xl p-4 bg-slate-50">
            <strong>Portfolio demo.</strong> No bookings, reservations or payments are made.
            Prices, reviews, policies and trip details below are mockup placeholders.
            Use sample details only. Card entry is disabled.
          </p>
        </aside>
        <PaymentDetails />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

export default App;
