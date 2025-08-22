import React from 'react';
import catering from '../assets/services/catering.jpg';
import decoration from '../assets/services/decoration.jpg';
import sound from '../assets/services/sound.jpg';
import photo from '../assets/services/photo.jpg';
import print from '../assets/services/printing.jpg';
import cloth from '../assets/services/Clothes.jpg';
import transport from '../assets/services/transportation.jpg';
import mua from '../assets/services/mua.jpg';
import venue from '../assets/services/venue.jpg';

const Services = () => {
    return (
        <div className="services-container">
            {/* service section */}
            <div className='services-section'>
                <h1>OUR SERVICES</h1>
                <p>Explore the wide range of services we offer to make your events extraordinary.</p>
                <div className='services'>
                    {/* Individual service member */}
                    <div className='service'>
                        <img src={catering} alt='Catering' />
                        <p className='service-name'>Catering</p>
                        <p className='service-role'>Delicious cuisines tailored for your event.</p>
                    </div>
                    <div className='service'>
                        <img src={decoration} alt='Decoration' />
                        <p className='service-name'>Decoration</p>
                        <p className='service-role'>Breathtaking decor to enhance your theme.</p>
                    </div>
                    <div className='service'>
                        <img src={sound} alt='Sound' />
                        <p className='service-name'>Sound</p>
                        <p className='service-role'>Professional sound systems for every occasion.</p>
                    </div>
                    <div className='service'>
                        <img src={photo} alt='Photography' />
                        <p className='service-name'>Photography</p>
                        <p className='service-role'>Capture every special moment perfectly.</p>
                    </div>
                    <div className='service'>
                        <img src={print} alt='Printing' />
                        <p className='service-name'>Printing</p>
                        <p className='service-role'>Custom-designed invitations and banners.</p>
                    </div>
                    <div className='service'>
                        <img src={cloth} alt='Clothing' />
                        <p className='service-name'>Clothing</p>
                        <p className='service-role'>Elegant attire for your special day.</p>
                    </div>
                    <div className='service'>
                        <img src={transport} alt='Trasportation' />
                        <p className='service-name'>Transportation</p>
                        <p className='service-role'>Hassle-free transport arrangements.</p>
                    </div>
                    <div className='service'>
                        <img src={mua} alt='MUA' />
                        <p className='service-name'>Make-Up Artist</p>
                        <p className='service-role'>Expert makeup artists for a flawless look.</p>
                    </div>
                    <div className='service'>
                        <img src={venue} alt='Venue' />
                        <p className='service-name'>Venue</p>
                        <p className='service-role'>Find the perfect venue for your event.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Services;
