import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'; // Update import to use Routes
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Services from './components/Services';
import OurWork from './components/OurWork';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import './App.css';

const App = () => {
    return (
        <Router>
            <Header />
            <Routes> {/* Replace Switch with Routes */}
                <Route path="/" element={<Home />} /> {/* Update component prop to element */}
                <Route path="/services" element={<Services />} />
                <Route path="/our-work" element={<OurWork />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/contact-us" element={<ContactUs />} />
            </Routes>
            <Footer />
        </Router>
    );
};

export default App;