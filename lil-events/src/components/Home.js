import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCarousel } from './Carousel';

const images = [
    require('../assets/A1.png'),
    require('../assets/A2.png'),
    require('../assets/A3.png'),
];

const Home = () => {
    const currentIndex = useCarousel(images);
    const navigate = useNavigate();

    return (
        <div>
            <div className="carousel">
                {images.map((img, index) => (
                    <div
                        key={index}
                        className="carousel-slide"
                        style={{
                            transform: `translateX(-${currentIndex * 100}%)`,
                        }}
                    >
                        <img src={img} alt={`Slide ${index + 1}`} />
                    </div>
                ))}
            </div>
            <div className="home">
                <div className="welcome-section">
                    <h2>Welcome to Li'lEvents</h2>
                    <p>Your one-stop solution for all event management needs.</p>
                </div>

                <div className="introduction">
                    <h2>WE ARE THE NEW AGE WEDDING PLANNERS</h2>
                    <p>
                        A wedding is, more than anything, a shining memory. It’s a production, with the bride and groom playing 
                        the main characters, while everyone else plays a supporting role.
                    </p>
                    <p>
                        Shaadi Squad is behind the scenes, working tirelessly to make sure that there’s no hitch on the show. 
                        It’s our job to see that things run smoothly.
                    </p>
                    <p>
                        We tackle every situation, no matter how big or small. Not a single hair, flower, or chair will be out 
                        of place on your big day.
                    </p>
                    <p>
                        Let us begin creating your story, your gateway to the rest of your life.
                    </p>
                    <button
                        className="read-more-button"
                        onClick={() => navigate('/about-us')}
                    >
                        READ MORE
                    </button>
                </div>

                <div className="instagram-section">
                    <h2>Our Latest Instagram Posts</h2>
                    <div className="instagram-posts">
                        <div className="instagram-post">
                            <img src="https://via.placeholder.com/150" alt="Post 1" />
                            <p>Event in Paris</p>
                        </div>
                        <div className="instagram-post">
                            <img src="https://via.placeholder.com/150" alt="Post 2" />
                            <p>Beach Wedding</p>
                        </div>
                        <div className="instagram-post">
                            <img src="https://via.placeholder.com/150" alt="Post 3" />
                            <p>Corporate Event</p>
                        </div>
                        <div className="instagram-post">
                            <img src="https://via.placeholder.com/150" alt="Post 4" />
                            <p>Birthday Bash</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
