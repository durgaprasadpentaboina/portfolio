import React, { useState } from 'react';
import './contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const accessKey = "54e86e5f-0429-4dda-949c-e9eda792443d";

    const formPayload = {
      access_key: accessKey,
      from_name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      replyto: formData.email,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formPayload),
      });

      const result = await response.json();
      console.log("Web3Forms Response:", result);

      if (result.success) {
        setStatus("Your message has been sent!");
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus(`Failed: ${result.message || "Please try again."}`);
      }
    } catch (error) {
      console.error("Web3Forms Error:", error);
      setStatus("An error occurred. Please try again.");
    }
  };

  return (
    <div className="contact-main-container">
      <div className="contact-container">
        <h2 className="contact-title">Contact Me!</h2>
        <div className="contact-details">
          <p>Email: <a href="mailto:durgaprasadpentaboina2@gmail.com">durgaprasadpentaboina2@gmail.com</a></p>
          <p>LinkedIn: <a href="https://www.linkedin.com/in/durgaprasad-pentaboina-9905452b6" target="_blank" rel="noreferrer">linkedin.com/in/durgaprasad-pentaboina</a></p>
          <p>Twitter: <a href="https://twitter.com/durgaprasad071" target="_blank" rel="noreferrer">@durgaprasad071</a></p>
          <p>Location: Hyderabad, India</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input 
              type="text" id="name" name="name" value={formData.name}
              onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" id="email" name="email" value={formData.email}
              onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input 
              type="text" id="subject" name="subject" value={formData.subject}
              onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea 
              id="message" name="message" value={formData.message}
              onChange={handleChange} required />
          </div>

          <button type="submit" className="submit-button">Send Message</button>
        </form>

        {status && (
          <p className={`status-message ${status.includes('sent') ? 'success' : 'error'}`}>
            {status}
          </p>
        )}
      </div>
    </div>
  );
};

export default Contact;
