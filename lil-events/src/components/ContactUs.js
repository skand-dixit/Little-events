import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faFacebook } from '@fortawesome/free-brands-svg-icons';


const ContactUs = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <div className="contact-container">
            <h1>CONTACT US</h1>

            <div className="address">
                <p>
                    <a href="https://www.google.com/maps/place/123+Event+Lane" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faMapMarkerAlt} />
                    </a> 123 Event Lane, City, Country
                </p>
            </div>

            <div className="contact-details">
                <p>
                    <a href="mailto:contact@lilevents.com" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faEnvelope} />
                    </a> contact@lilevents.com
                </p>
                <p>
                    <a href="tel:1234567890" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faPhone} />
                    </a> +91-9876543210
                </p>
            </div>

            <div className="contact-details">
                <p>
                    <a href="https://www.instagram.com/lilevents" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faInstagram} />
                    </a> @lil_events
                </p>
                <p>
                    <a href="https://www.facebook.com/lilevents" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faFacebook} />
                    </a> /lil_events
                </p>
            </div>

            <h1>ENTER YOUR QUERY</h1>
            <form onSubmit={handleSubmit} className="contact-form">
                <label>
                    Enter Your Name:
                    <input type="text" name="name" onChange={handleChange} required />
                </label>
                <label>
                    Enter Your Email:
                    <input type="email" name="email" onChange={handleChange} required />
                </label>
                <label>
                    Enter Your Message:
                    <textarea name="message" onChange={handleChange} required></textarea>
                </label>
                <button type="submit">Send Message</button>
            </form>
        </div>
    );
};

export default ContactUs;
