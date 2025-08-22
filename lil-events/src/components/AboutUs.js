import React from 'react';
import { useEffect } from 'react';

const AboutUs = () => {
    useEffect(() => {
        window.scrollTo(0, 0); // Scroll to the top of the page
    }, []);
    return (
        <div className='about'>
            {/* Main heading */}
            <div className='about-section'>
                <h1>ABOUT US</h1>
                <p>We are committed to delivering exceptional experiences and creating unforgettable events for our clients.</p>
            </div>

            <div className='about-section'>
                <h2>OUR VISION</h2>
                <p>
                    Our vision is to be a leader in the event planning industry, known for our innovation, passion, and dedication to delivering
                    unique and memorable experiences. We aim to redefine event planning by consistently exceeding client expectations and bringing their
                    visions to life with precision and creativity.
                </p>
            </div>

            <div className='about-section'>
                <h2>OUR TEAM</h2>
                <div className='team'>
                    <div className='team-member'>
                        <img src='https://via.placeholder.com/150' alt='Emily Johnson' />
                        <p className='team-member-name'>Emily Johnson</p>
                        <p className='team-member-role'>Event Manager</p>
                    </div>
                    <div className='team-member'>
                        <img src='https://via.placeholder.com/150' alt='Michael Lee' />
                        <p className='team-member-name'>Michael Lee</p>
                        <p className='team-member-role'>Marketing Head</p>
                    </div>
                    <div className='team-member'>
                        <img src='https://via.placeholder.com/150' alt='Michael Lee' />
                        <p className='team-member-name'>Michael Lee</p>
                        <p className='team-member-role'>Marketing Head</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
