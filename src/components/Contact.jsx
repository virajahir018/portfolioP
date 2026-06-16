function Contact() {
  return (
    <section id="contact" className="bg-light py-5">
      <div className="container">
        <h2 className="text-center mb-4">
          Contact Me
        </h2>

        <form className="w-50 mx-auto">

          <input
            type="text"
            placeholder="Name"
            className="form-control mb-3"
          />

          <input
            type="email"
            placeholder="Email"
            className="form-control mb-3"
          />

          <textarea
            rows="4"
            placeholder="Message"
            className="form-control mb-3"
          ></textarea>

          <button className="btn btn-primary w-100">
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
}

export default Contact;