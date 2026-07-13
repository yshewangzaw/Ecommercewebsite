export default function Contact() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-center text-yellow-600 mb-10">
        Contact Us
      </h1>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Form */}

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-lg px-4 py-3 mb-4"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full border rounded-lg px-4 py-3 mb-4"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full border rounded-lg px-4 py-3 mb-4"
          />

          <button
            className="
            bg-yellow-500
            text-white
            px-8
            py-3
            rounded-lg
            hover:bg-yellow-600
            transition
            "
          >
            Send Message
          </button>
        </div>

        {/* Contact Information */}

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6">Contact Information</h2>

          <div className="space-y-5 text-gray-700">
            <p>📍 Addis Ababa, Ethiopia</p>

            <p>📞 +251 900 000 000</p>

            <p>✉️ support@shopease.com</p>

            <p>🕒 Monday - Saturday</p>

            <p>8:00 AM - 6:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
}
