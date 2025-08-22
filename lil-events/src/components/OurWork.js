import React from 'react';
import catering from '../assets/services/catering.jpg';
import decoration from '../assets/services/decoration.jpg';
import sound from '../assets/services/sound.jpg';
import photo from '../assets/services/photo.jpg';


const OurWork = () => {
    return (
        <div className='ourwork'>
             <div className='works-section'>
                <h1>OUR WORK</h1>
                <p>Check out some of our past events and projects.</p>
                <div className='works'>
                    {/* Individual work member */}
                    <div className='work'>
                        <img src={catering} alt='Catering' />
                        <p className='work-name'>Catering</p>
                        <p className='work-role'>Delicious cuisines tailored for your event.</p>
                    </div>
                    <div className='work'>
                        <img src={decoration} alt='Decoration' />
                        <p className='work-name'>Decoration</p>
                        <p className='work-role'>Breathtaking decor to enhance your theme.</p>
                    </div>
                    <div className='work'>
                        <img src={sound} alt='Sound' />
                        <p className='work-name'>Sound</p>
                        <p className='work-role'>Professional sound systems for every occasion.</p>
                    </div>
                    <div className='work'>
                        <img src={photo} alt='Photography' />
                        <p className='work-name'>Photography</p>
                        <p className='work-role'>Capture every special moment perfectly.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OurWork;
