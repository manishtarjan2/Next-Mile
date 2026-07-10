import React, { useState } from "react";
import logoImg from "../assets/logo.jpg";

export default function MealsStore({ onAddToCart }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [sliderIndex, setSliderIndex] = useState(0);

  const meals = [
    {
      id: "meal-poha",
      name: "Poha",
      desc: "Light • Tasty • Wholesome",
      price: 49,
      badge: "MINI PACK",
      accentColor: "#4E9F3D", // Green accent for Poha
      details: "A classic Indian breakfast made of flattened rice, tempered with mustard seeds, curry leaves, and peanuts."
    },
    {
      id: "meal-dal-chawal",
      name: "Dal Chawal",
      desc: "Simple • Comforting • Delicious",
      price: 59,
      badge: "CLASSIC MEAL",
      accentColor: "#D3AD7F", // Golden brown for Dal
      details: "Homestyle yellow dal tadka served with hot steamed basmati rice. Ultimate comfort food for travel."
    },
    {
      id: "meal-paneer-rice",
      name: "Paneer Rice",
      desc: "Rich • Protein • Flavorful",
      price: 69,
      badge: "PREMIUM PACK",
      accentColor: "#DE834E", // Paneer color
      details: "Soft paneer cubes tossed in a rich tomato gravy, served alongside fragrant jeera rice."
    },
    {
      id: "meal-veg-biryani",
      name: "Veg Biryani",
      desc: "Aromatic • Spicy • Satisfying",
      price: 79,
      badge: "ROYAL PACK",
      accentColor: "#C34A36", // Biryani red-orange
      details: "Slow-cooked basmati rice with exotic vegetables, layered with aromatic spices and saffron."
    }
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const shiftSlider = (direction) => {
    if (direction === "next") {
      setSliderIndex((prev) => (prev + 1) % meals.length);
    } else {
      setSliderIndex((prev) => (prev - 1 + meals.length) % meals.length);
    }
  };

  // Styled Mock Meal Container SVG Illustration
  const renderMealPackageMock = (meal) => {
    return (
      <div 
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          background: "#FFF8F2",
          border: "2px solid #D2C4B9",
          borderRadius: "8px",
          overflow: "hidden",
          boxShadow: "inset 0 0 15px rgba(0,0,0,0.05)"
        }}
      >
        {/* Top sealing strip */}
        <div style={{ height: "15px", background: "repeating-linear-gradient(45deg, #f26c22, #f26c22 10px, #ffffff 10px, #ffffff 20px)" }} />
        
        {/* Brand label */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.5rem 0.75rem", borderBottom: "1px dashed #D2C4B9" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <img src={logoImg} alt="logo" style={{ width: "20px", height: "20px", borderRadius: "50%", border: "1px solid #FAF8F5" }} />
            <span style={{ fontSize: "0.7rem", fontWeight: "bold", color: "#0F1A30" }}>Next Mile</span>
          </div>
          <span style={{ fontSize: "0.55rem", fontWeight: "600", color: "#f26c22", border: "1px solid #f26c22", borderRadius: "3px", padding: "0px 3px" }}>
            ONLY ₹{meal.price}
          </span>
        </div>

        {/* Meal graphics/content */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0.5rem" }}>
          {/* Veg mark */}
          <div style={{ position: "absolute", top: "25px", right: "8px", display: "flex", alignItems: "center", justifyContent: "center", width: "12px", height: "12px", border: "1.5px solid green" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "green" }} />
          </div>
          
          <span style={{ fontSize: "1.2rem", fontWeight: "800", color: meal.accentColor, fontFamily: "var(--font-heading)" }}>
            {meal.name}
          </span>
          <span style={{ fontSize: "0.55rem", color: "var(--text-secondary)", fontStyle: "italic", textAlign: "center", padding: "0 0.5rem" }}>
            {meal.desc}
          </span>

          {/* Steam animation graphic */}
          <div style={{ display: "flex", gap: "3px", marginTop: "4px" }}>
            <span style={{ animation: "steam 1.5s infinite", fontSize: "0.8rem", color: "#E07A5F" }}>♨</span>
            <span style={{ animation: "steam 1.5s infinite 0.3s", fontSize: "0.8rem", color: "#E07A5F" }}>♨</span>
          </div>
        </div>

        {/* Info footer */}
        <div style={{ padding: "0.4rem 0.6rem", background: "#f2ece4", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #D2C4B9", fontSize: "0.55rem", fontWeight: "600", color: "var(--text-secondary)" }}>
          <span>READY TO EAT</span>
          <span style={{ color: "#E07A5F" }}>NO PRESERVATIVES</span>
        </div>
      </div>
    );
  };

  return (
    <div className="meals-section-container">
      <header className="hero" style={{ marginBottom: "2rem", position: "relative" }}>
        {/* Brand logo watermark integrated in the train background */}
        <div style={{
          position: "absolute",
          bottom: "10%",
          right: "26%",
          width: "200px",
          height: "200px",
          backgroundImage: `url(${logoImg})`,
          backgroundSize: "contain",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: "0.06",
          pointerEvents: "none",
          zIndex: 0
        }} />
        <div className="hero-grid" style={{ position: "relative", zIndex: 1 }}>
        {/* Left Side: Slogan, Bullet checkpoints */}
        <div className="hero-content" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div className="hero-tagline" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <img src={logoImg} alt="logo" style={{ width: "24px", height: "24px", borderRadius: "50%" }} />
            <span>GOOD FOOD. EVERY JOURNEY. TOGETHER.</span>
          </div>
          <h1 className="hero-title" style={{ fontSize: "2.3rem", color: "var(--text-primary)", lineHeight: "1.2" }}>
            Good Food.<br />Every Journey.<br /><span style={{ color: "var(--accent-saffron)" }}>Together.</span>
          </h1>
          <p className="hero-desc" style={{ fontSize: "0.92rem", color: "var(--text-secondary)", margin: "0 0 1.25rem 0" }}>
            Ready to eat. Made with love. Delivered to your journey seat. Spotless packaging, FSSAI assured purity, and instant hot meals in just 2 minutes.
          </p>

          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ color: "green", fontSize: "1.1rem" }}>🌿</span>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <strong style={{ fontSize: "0.75rem", color: "var(--text-primary)" }}>NO ADDED</strong>
                <span style={{ fontSize: "0.65rem", color: "var(--text-secondary)" }}>PRESERVATIVES</span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ color: "var(--accent-saffron)", fontSize: "1.1rem" }}>🛡️</span>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <strong style={{ fontSize: "0.75rem", color: "var(--text-primary)" }}>HYGIENIC</strong>
                <span style={{ fontSize: "0.65rem", color: "var(--text-secondary)" }}>& SAFE AUDITED</span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ color: "var(--accent-gold)", fontSize: "1.1rem" }}>⏱️</span>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <strong style={{ fontSize: "0.75rem", color: "var(--text-primary)" }}>READY IN</strong>
                <span style={{ fontSize: "0.65rem", color: "var(--text-secondary)" }}>2 MINUTES</span>
              </div>
            </div>
          </div>

          <button 
            className="search-button" 
            onClick={() => {
              const el = document.getElementById("our-meals-slider");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            style={{ 
              alignSelf: "flex-start", 
              padding: "0.6rem 1.5rem", 
              fontSize: "0.85rem", 
              borderRadius: "30px", 
              display: "flex", 
              alignItems: "center", 
              gap: "0.5rem",
              background: "var(--accent-saffron)",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow: "0 4px 15px rgba(242, 108, 34, 0.3)"
            }}
          >
            EXPLORE MEALS <span style={{ transition: "0.3s" }}>→</span>
          </button>
        </div>

        {/* Right Side: Featured Meal Tray mockup */}
        <div className="hero-brand-card-container">
          <div className="hero-brand-card glass-panel" style={{ width: "100%", padding: "1rem", position: "relative", maxWidth: "300px" }}>
            <span style={{ position: "absolute", top: "0.75rem", right: "0.75rem", background: "red", color: "white", fontWeight: "bold", fontSize: "0.7rem", padding: "0.2rem 0.4rem", borderRadius: "4px", zIndex: 2 }}>
              ONLY ₹49
            </span>
            <div style={{ width: "100%", height: "160px", borderRadius: "8px", overflow: "hidden", marginBottom: "0.75rem", border: "1px solid var(--bg-tertiary)" }}>
              {renderMealPackageMock(meals[0])}
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: "800", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  POHA
                  <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "10px", height: "10px", border: "1.5px solid green" }}>
                    <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "green" }} />
                  </div>
                </h3>
                <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>Light, Tasty Travel Snack</p>
              </div>
              <div style={{ fontSize: "1.15rem", fontWeight: "800", color: "var(--accent-saffron)" }}>₹49</div>
            </div>

            <button 
              className="meal-card-btn" 
              onClick={() => onAddToCart(meals[0])}
              style={{ padding: "0.6rem 1rem", fontSize: "0.85rem", borderRadius: "6px" }}
            >
              🛒 ADD TO CART
            </button>
            
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.65rem", color: "var(--text-muted)", marginTop: "0.75rem", borderTop: "1px solid var(--bg-tertiary)", paddingTop: "0.5rem" }}>
              <span>Prep: 2 Mins</span>
              <span>Weight: 100g</span>
              <span style={{ color: "green", fontWeight: "600" }}>Veg</span>
            </div>
          </div>
        </div>
      </div>
    </header>

      {/* Slogan separator */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem", margin: "1rem 0" }}>
        <div style={{ flex: 1, height: "1px", background: "var(--bg-tertiary)" }} />
        <span style={{ fontStyle: "italic", fontSize: "1.1rem", color: "var(--accent-saffron)", fontWeight: 600 }}>Har Safar, Hum Saath. ❤️</span>
        <div style={{ flex: 1, height: "1px", background: "var(--bg-tertiary)" }} />
      </div>

      {/* Our Meals slider grid */}
      <section id="our-meals-slider" className="meals-section">
        <div className="meals-slider-header">
          <h2>🍱 Our Travel Meals</h2>
          <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>Made with love • Prepared in 2 minutes</span>
        </div>

        <div className="meals-grid">
          {meals.map((meal) => (
            <div key={meal.id} className="meal-card">
              <span className="meal-card-badge">{meal.badge}</span>
              <div className="meal-card-img-wrapper" style={{ height: "150px" }}>
                {renderMealPackageMock(meal)}
              </div>
              <h3 className="meal-card-name" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem" }}>
                {meal.name}
                <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "10px", height: "10px", border: "1px solid green" }}>
                  <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "green" }} />
                </div>
              </h3>
              <p className="meal-card-desc">{meal.desc}</p>
              <div className="meal-card-price">₹{meal.price}</div>
              <button className="meal-card-btn" onClick={() => onAddToCart(meal)}>
                🛒 Add To Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Why Next Mile Section */}
      <section className="why-section">
        <h2 className="why-section-title">Why Next Mile?</h2>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon-wrapper">🌱</div>
            <h3 className="why-heading">No Added Preservatives</h3>
            <p className="why-desc">We use natural ingredients and advanced dehydration to lock in taste and health.</p>
          </div>
          <div className="why-card">
            <div className="why-icon-wrapper">🛡️</div>
            <h3 className="why-heading">Hygienic & Safe</h3>
            <p className="why-desc">Every batch is prepared in state-of-the-art clean kitchens following FSSAI audits.</p>
          </div>
          <div className="why-card">
            <div className="why-icon-wrapper">⏱️</div>
            <h3 className="why-heading">Ready in 2 Minutes</h3>
            <p className="why-desc">Just add hot water, cover, and wait for 2 minutes to enjoy piping hot food.</p>
          </div>
          <div className="why-card">
            <div className="why-icon-wrapper">👜</div>
            <h3 className="why-heading">Travel Friendly</h3>
            <p className="why-desc">Compact packaging designed specifically to fit in your luggage and train tray.</p>
          </div>
          <div className="why-card">
            <div className="why-icon-wrapper">❤️</div>
            <h3 className="why-heading">Made with Love</h3>
            <p className="why-desc">Authentic homestyle taste that reminds you of home on every journey.</p>
          </div>
        </div>
      </section>

      {/* Made for Every Journey section */}
      <section className="journey-promo-banner">
        <div className="journey-promo-content">
          <h2 className="journey-promo-title">
            Made for<br /><span>Every Journey</span>
          </h2>
          <ul className="journey-promo-list">
            <li className="journey-promo-item">Train Journeys</li>
            <li className="journey-promo-item">Road Trips</li>
            <li className="journey-promo-item">Office Lunch</li>
            <li className="journey-promo-item">Daily Meals</li>
          </ul>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
            Next Mile travels with you wherever you go. Whether climbing the ghats or commuting to work, enjoy delicious hot meals.
          </p>
        </div>
        <div style={{ position: "relative", width: "100%", height: "200px", borderRadius: "8px", overflow: "hidden", border: "1px solid var(--bg-tertiary)" }}>
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(45deg, #132244, #050a18)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "white", padding: "1.5rem" }}>
            <span style={{ fontSize: "2.5rem" }}>🚄</span>
            <strong style={{ fontSize: "1.1rem", marginTop: "0.5rem" }}>Next Mile Express Delivery</strong>
            <span style={{ fontSize: "0.75rem", color: "#ffc085", marginTop: "0.25rem", textAlign: "center" }}>
              Direct seat delivery partnered with IRCTC e-Catering & station audits.
            </span>
          </div>
        </div>
      </section>

      {/* Newsletter signup */}
      <section className="newsletter-banner">
        <h2 className="newsletter-title">Never Miss a Meal! ❤️</h2>
        <p className="newsletter-desc">
          Subscribe for offers, new food launches, and exciting updates delivered to your inbox.
        </p>
        {subscribed ? (
          <div style={{ padding: "0.5rem 1rem", background: "rgba(16, 172, 132, 0.15)", color: "#10ac84", border: "1px solid rgba(16, 172, 132, 0.25)", borderRadius: "4px", fontWeight: "600" }}>
            🎉 Thank you for subscribing!
          </div>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              className="newsletter-input"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="newsletter-btn">
              SUBSCRIBE
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
