


import React from "react";
import { useEffect, useState } from "react";
import "./App.css";

const SERVICES = [
  {
    id: "sofa-dry",
    name: "3-Seater Sofa Dry Cleaning",
    category: "Sofa Cleaning",
    price: 599,
    time: "45 Minutes",
    icon: "🛋️",
    description: "Dry cleaning service for your 3-seater sofa.",
    included: "3-seater sofa cleaning"
  },
  {
    id: "sofa-wet",
    name: "3-Seater Sofa Wet Cleaning",
    category: "Sofa Cleaning",
    price: 599,
    time: "45 Minutes",
    icon: "🧽",
    description: "Wet cleaning service for your 3-seater sofa.",
    included: "3-seater sofa wet cleaning"
  },
  {
    id: "carpet",
    name: "Carpet Cleaning",
    category: "Carpet Cleaning",
    price: 399,
    time: "To be confirmed",
    icon: "🧹",
    description: "Cleaning service for your carpet.",
    included: "Carpet cleaning"
  }
];

const STATUSES = [
  "New Booking",
  "Partner Assigned",
  "Booking Confirmed",
  "Partner On The Way",
  "Service Started",
  "Completed",
  "Cancelled"
];

function loadBookings() {
  try {
    return JSON.parse(
      localStorage.getItem("cleaningBookings") || "[]"
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [page, setPage] = useState("home");
  const [bookings, setBookings] = useState(loadBookings);
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [currentBooking, setCurrentBooking] = useState(null);

  const [loggedIn, setLoggedIn] = useState(false);
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "cleaningBookings",
      JSON.stringify(bookings)
    );
  }, [bookings]);

  function goTo(target) {
    setPage(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectService(service) {
    setSelectedService(service);
    goTo("booking");
  }

  function submitBooking(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const booking = {
      id: `BK${Date.now().toString().slice(-8)}`,
      customerName: form.get("customerName"),
      mobile: form.get("mobile"),
      address: form.get("address"),
      service: selectedService.name,
      category: selectedService.category,
      price: selectedService.price,
      date: form.get("date"),
      time: form.get("time"),
      payment: form.get("payment"),
      partner: "Pending Assignment",
      status: "New Booking",
      whatsappStatus: "Not Connected",
      otpStatus: "Not Generated",
      createdAt: new Date().toLocaleString()
    };

    setBookings((previous) => [booking, ...previous]);
    setCurrentBooking(booking);
    goTo("success");
  }

  function loginAdmin(event) {
    event.preventDefault();

    if (
      adminUsername === "admin" &&
      adminPassword === "admin123"
    ) {
      setLoggedIn(true);
      setLoginError("");
      goTo("admin");
    } else {
      setLoginError("Incorrect username or password.");
    }
  }

  function updateBooking(id, field, value) {
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === id
          ? { ...booking, [field]: value }
          : booking
      )
    );
  }

  function deleteBooking(id) {
    if (
      window.confirm(
        "Are you sure you want to delete this booking?"
      )
    ) {
      setBookings((previous) =>
        previous.filter((booking) => booking.id !== id)
      );
    }
  }

  return (
    <div className="website">

      {/* HEADER */}
      <header className="header">
        <button
          className="brand"
          onClick={() => goTo("home")}
        >
          <span className="brand-icon">✦</span>
          <span>
            <strong>Cleaning Services</strong>
            <small>SOFA & CARPET CARE</small>
          </span>
        </button>

        <nav className="navigation">
          <button onClick={() => goTo("home")}>Home</button>
          <button onClick={() => goTo("services")}>Services</button>
          <button onClick={() => goTo("how")}>How It Works</button>

          <button
            className="nav-book"
            onClick={() => selectService(SERVICES[0])}
          >
            Book Now
          </button>
        </nav>
      </header>

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          <section className="hero">

            <div className="hero-content">
              <span className="eyebrow">
                PROFESSIONAL CLEANING SERVICES
              </span>

              <h1>
                Give Your Sofa A <span>Fresh Look</span>
              </h1>

              <p>
                Professional 3-seater sofa and carpet cleaning
                services for a cleaner and more comfortable home.
              </p>

              <button
                className="primary-btn"
                onClick={() => goTo("services")}
              >
                Explore Services →
              </button>

              <div className="hero-points">
                <span>✓ Easy Online Booking</span>
                <span>✓ Clear Service Prices</span>
              </div>
            </div>

            {/* SOFA VIDEO */}
            <div className="hero-visual">

              <video
                className="hero-video"
                autoPlay
                muted
                loop
                playsInline
              >
 <source
  src="/videos/sofa-cleaning.mp4"
  type="video/mp4"
/>

                Your browser does not support video.
              </video>

              <div className="hero-label">
                A Cleaner, Fresher Home
              </div>

            </div>
          </section>

          <section className="feature-strip">
            <div>
              <strong>3-Seater Sofa</strong>
              <span>Dry & Wet Cleaning</span>
            </div>

            <div>
              <strong>Carpet Cleaning</strong>
              <span>Additional Cleaning Service</span>
            </div>

            <div>
              <strong>Online Booking</strong>
              <span>Book From Your Home</span>
            </div>
          </section>

          <ServiceSection onSelect={selectService} />
          <HowSection />
        </>
      )}

      {/* SERVICES PAGE */}
      {page === "services" && (
        <main className="page-container">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="Choose Your Cleaning Service"
            description="Select the service you want to book."
          />

          <ServiceSection onSelect={selectService} />
        </main>
      )}

      {/* HOW IT WORKS PAGE */}
      {page === "how" && (
        <main className="page-container">
          <SectionHeading
            eyebrow="BOOKING PROCESS"
            title="How It Works"
            description="Follow these simple steps to book your service."
          />

          <HowSection />
        </main>
      )}

      {/* BOOKING PAGE */}
      {page === "booking" && (
        <main className="page-container booking-page">
          <SectionHeading
            eyebrow="BOOK YOUR SERVICE"
            title="Complete Your Booking"
            description="Enter your details to submit your booking request."
          />

          <form
            className="booking-form"
            onSubmit={submitBooking}
          >
            <div className="selected-service">
              <span className="selected-icon">
                {selectedService.icon}
              </span>

              <div>
                <strong>{selectedService.name}</strong>
                <span>
                  ₹{selectedService.price} · {selectedService.time}
                </span>
              </div>
            </div>

            <label>Select Service</label>

            <select
              value={selectedService.id}
              onChange={(event) => {
                const service = SERVICES.find(
                  (item) => item.id === event.target.value
                );

                setSelectedService(service);
              }}
            >
              {SERVICES.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name} - ₹{service.price}
                </option>
              ))}
            </select>

            <div className="form-grid">
              <div>
                <label>Customer Name</label>
                <input
                  name="customerName"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label>Mobile Number</label>
                <input
                  name="mobile"
                  type="tel"
                  pattern="[0-9+() -]{8,18}"
                  placeholder="Enter mobile number"
                  required
                />
              </div>

              <div className="full-width">
                <label>Complete Address</label>
                <textarea
                  name="address"
                  placeholder="House number, street, area, city and PIN code"
                  required
                />
              </div>

              <div>
                <label>Preferred Date</label>
                <input
                  name="date"
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              <div>
                <label>Preferred Time</label>
                <select name="time" required defaultValue="">
                  <option value="" disabled>Select time</option>
                  <option>9 AM - 11 AM</option>
                  <option>11 AM - 1 PM</option>
                  <option>1 PM - 3 PM</option>
                  <option>3 PM - 5 PM</option>
                  <option>5 PM - 7 PM</option>
                </select>
              </div>

              <div className="full-width">
                <label>Payment Preference</label>
                <select name="payment" required defaultValue="">
                  <option value="" disabled>
                    Select payment preference
                  </option>
                  <option>Pay Online - To Be Integrated</option>
                  <option>Pay After Service - To Be Confirmed</option>
                </select>
              </div>
            </div>

            <div className="booking-total">
              <span>Service Price</span>
              <strong>₹{selectedService.price}</strong>
            </div>

            <button
              className="primary-btn full-button"
              type="submit"
            >
              Submit Booking →
            </button>

            <p className="form-note">
              This demo stores booking details in the current browser.
              Online payment and WhatsApp notifications are not connected yet.
            </p>
          </form>
        </main>
      )}

      {/* BOOKING SUCCESS */}
      {page === "success" && currentBooking && (
        <main className="page-container success-page">
          <div className="success-card">
            <div className="success-icon">✓</div>

            <span className="eyebrow">
              BOOKING REQUEST RECEIVED
            </span>

            <h1>Thank You!</h1>

            <p>
              Your booking request has been saved successfully.
            </p>

            <div className="booking-receipt">
              <div>
                <span>Booking ID</span>
                <strong>{currentBooking.id}</strong>
              </div>

              <div>
                <span>Customer</span>
                <strong>{currentBooking.customerName}</strong>
              </div>

              <div>
                <span>Service</span>
                <strong>{currentBooking.service}</strong>
              </div>

              <div>
                <span>Date</span>
                <strong>{currentBooking.date}</strong>
              </div>

              <div>
                <span>Price</span>
                <strong>₹{currentBooking.price}</strong>
              </div>

              <div>
                <span>Booking Status</span>
                <strong>{currentBooking.status}</strong>
              </div>
            </div>

            <p className="form-note">
              This is a demo confirmation. Actual WhatsApp updates and OTP
              will work after backend integration.
            </p>

            <button
              className="primary-btn"
              onClick={() => goTo("home")}
            >
              Back To Home
            </button>
          </div>
        </main>
      )}

      {/* ADMIN LOGIN */}
      {page === "admin-login" && (
        <main className="page-container login-page">
          <form
            className="login-form"
            onSubmit={loginAdmin}
          >
            <span className="eyebrow">ADMIN PANEL</span>

            <h1>Admin Login</h1>

            <p>Login to manage customer bookings.</p>

            <label>Username</label>

            <input
              value={adminUsername}
              onChange={(e) => setAdminUsername(e.target.value)}
              placeholder="Enter username"
              required
            />

            <label>Password</label>

            <input
              type="password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              placeholder="Enter password"
              required
            />

            {loginError && (
              <p className="error-message">{loginError}</p>
            )}

            <button className="primary-btn full-button">
              Login
            </button>

            <small>Demo login: admin / admin123</small>
          </form>
        </main>
      )}

      {/* ADMIN DASHBOARD */}
      {page === "admin" && loggedIn && (
        <main className="page-container admin-page">

          <div className="admin-heading">
            <div>
              <span className="eyebrow">COMPANY ADMIN PANEL</span>

              <h1>Booking Dashboard</h1>

              <p>Manage customer bookings and service status.</p>
            </div>

            <button
              className="logout-btn"
              onClick={() => {
                setLoggedIn(false);
                goTo("home");
              }}
            >
              Logout
            </button>
          </div>

          <div className="admin-stats">
            <StatCard
              title="Total Bookings"
              value={bookings.length}
            />

            <StatCard
              title="New Bookings"
              value={bookings.filter(
                (b) => b.status === "New Booking"
              ).length}
            />

            <StatCard
              title="Completed"
              value={bookings.filter(
                (b) => b.status === "Completed"
              ).length}
            />

            <StatCard
              title="Cancelled"
              value={bookings.filter(
                (b) => b.status === "Cancelled"
              ).length}
            />
          </div>

          <h2 className="table-title">All Bookings</h2>

          {bookings.length === 0 ? (
            <div className="empty-state">
              No bookings available yet.
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Customer Details</th>
                    <th>Service</th>
                    <th>Date / Time</th>
                    <th>Price</th>
                    <th>Partner</th>
                    <th>Status</th>
                    <th>WhatsApp</th>
                    <th>OTP</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id}>
                      <td>{booking.id}</td>

                      <td>
                        <strong>{booking.customerName}</strong>
                        <small>{booking.mobile}</small>
                        <small>{booking.address}</small>
                      </td>

                      <td>{booking.service}</td>

                      <td>
                        {booking.date}
                        <small>{booking.time}</small>
                      </td>

                      <td>₹{booking.price}</td>

                      <td>
                        <input
                          className="table-input"
                          value={booking.partner}
                          onChange={(e) =>
                            updateBooking(
                              booking.id,
                              "partner",
                              e.target.value
                            )
                          }
                          aria-label="Assigned partner"
                        />
                      </td>

                      <td>
                        <select
                          className="table-select"
                          value={booking.status}
                          onChange={(e) =>
                            updateBooking(
                              booking.id,
                              "status",
                              e.target.value
                            )
                          }
                        >
                          {STATUSES.map((status) => (
                            <option key={status}>{status}</option>
                          ))}
                        </select>
                      </td>

                      <td>{booking.whatsappStatus}</td>
                      <td>{booking.otpStatus}</td>

                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => deleteBooking(booking.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="admin-note">
            Demo dashboard only. Partner assignment, WhatsApp delivery,
            OTP delivery and notifications are not connected to a backend.
          </p>
        </main>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <h2>Cleaning Services</h2>

        <p>3-Seater Sofa & Carpet Cleaning</p>

        <span>
          © {new Date().getFullYear()} Cleaning Services
        </span>
      </footer>

      <button
        className="admin-entry"
        onClick={() => {
          setLoginError("");
          goTo("admin-login");
        }}
      >
        Admin Panel
      </button>

    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function ServiceSection({ onSelect }) {
  return (
    <section className="services-section">

      <SectionHeading
        eyebrow="OUR SERVICES"
        title="Our Cleaning Services"
        description="Select your preferred cleaning service."
      />

      <div className="service-grid">
        {SERVICES.map((service) => (
          <article className="service-card" key={service.id}>

            <div className="service-icon">
              {service.icon}
            </div>

            <span className="service-category">
              {service.category}
            </span>

            <h3>{service.name}</h3>

            <p>{service.description}</p>

            <div className="service-included">
              <strong>Service Includes</strong>
              <span>✓ {service.included}</span>
              <span>✓ Estimated time: {service.time}</span>
            </div>

            <div className="service-bottom">
              <div>
                <small>Service Price</small>
                <strong>₹{service.price}</strong>
              </div>

              <button onClick={() => onSelect(service)}>
                Book Now →
              </button>
            </div>

          </article>
        ))}
      </div>
    </section>
  );
}

function HowSection() {
  const steps = [
    ["01", "Select Service", "Choose 3-seater sofa or carpet cleaning."],
    ["02", "Enter Details", "Provide your contact number and address."],
    ["03", "Submit Booking", "Your booking request is saved with a Booking ID."],
    ["04", "Partner Confirmation", "The company can manage partner and booking status."],
    ["05", "Service Visit", "The partner visits the customer's address."],
    ["06", "Complete & Rate", "After service completion, customer feedback can be collected."]
  ];

  return (
    <section className="how-section">

      <SectionHeading
        eyebrow="SIMPLE PROCESS"
        title="How It Works"
        description="From booking to service completion."
      />

      <div className="steps-grid">
        {steps.map(([number, title, description]) => (
          <div className="step-card" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}
