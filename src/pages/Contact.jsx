import { useState } from 'react';
import { Mail, Send, MessageCircle } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: '',
      email: '',
      message: '',
    });
  };

  return (
    <div className="content-page contact-page">
      <section className="contact-heading">
        <span className="eyebrow">GET IN TOUCH</span>
        <h1>We would love to hear from you.</h1>
        <p>
          Have a question, suggestion, or feedback? Send us a message
          using the form below.
        </p>
      </section>

      <div className="contact-layout">
        <div className="contact-information">
          <div className="contact-info-icon">
            <MessageCircle size={30} />
          </div>

          <h2>Let's connect</h2>

          <p>
            Your feedback helps us improve Atmos and make the weather
            experience better.
          </p>

          <div className="contact-info-item">
            <Mail size={20} />
            <span>Contact through our message form</span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send us a message</h2>

          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-button">
            Send Message <Send size={17} />
          </button>

          {submitted && (
            <p className="success-message" role="status">
              Thank you! Your message has been submitted successfully.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Contact;