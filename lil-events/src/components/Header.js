import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faConciergeBell, faBriefcase, faInfoCircle, faEnvelope } from '@fortawesome/free-solid-svg-icons';

const Header = () => {
    const location = useLocation(); // Get current path

    return (
        <header className="header">
            <p className='name'>Li'l Events</p>
            <nav>
                <Link
                    to="/"
                    className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                >
                    <FontAwesomeIcon icon={faHome} /> <span>HOME</span>
                </Link>
                <Link
                    to="/services"
                    className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}
                >
                    <FontAwesomeIcon icon={faConciergeBell} /> <span>SERVICES</span>
                </Link>
                <Link
                    to="/our-work"
                    className={`nav-link ${location.pathname === '/our-work' ? 'active' : ''}`}
                >
                    <FontAwesomeIcon icon={faBriefcase} /> <span>OUR WORK</span>
                </Link>
                <Link
                    to="/about-us"
                    className={`nav-link ${location.pathname === '/about-us' ? 'active' : ''}`}
                >
                    <FontAwesomeIcon icon={faInfoCircle} /> <span>ABOUT US</span>
                </Link>
                <Link
                    to="/contact-us"
                    className={`nav-link ${location.pathname === '/contact-us' ? 'active' : ''}`}
                >
                    <FontAwesomeIcon icon={faEnvelope} /> <span>CONTACT US</span>
                </Link>
            </nav>
        </header>
    );
};

export default Header;
