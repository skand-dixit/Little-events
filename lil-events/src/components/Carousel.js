// carousel.js
import { useState, useEffect } from 'react';

export const useCarousel = (images, interval = 2000) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const scrollInterval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, interval);

        return () => clearInterval(scrollInterval);
    }, [images.length, interval]);

    return currentIndex;
};
