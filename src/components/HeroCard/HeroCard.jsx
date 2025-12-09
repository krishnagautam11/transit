import { useEffect, useRef } from "react";
import { Button } from '../Button/Button';
import { VideoBg } from '../videoBg/VideoBg';
import heroData from "../../data/hero.json";

export const HeroCard = () => {

    const counterRef = useRef(null);

    useEffect(() => {
        const el = counterRef.current;
        const target = heroData.stats.count;
        const duration = heroData.stats.duration;

        let start = 0;
        let startTime = null;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;

            const value = Math.min(
                Math.floor((progress / duration) * target),
                target
            );

            el.textContent = value;

            if (progress < duration) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, []);

    return (
        <div className="homePage-heroCard-wrapper">
            <VideoBg />

            <div className='home-heroCard-content'>
                
                <span className='heroCard-tagline py-5'>
                    {heroData.tagline}
                </span>

                <h1 className='heroCard-title pt-5'>
                    {heroData.title}
                </h1>

                <p className='heroCard-description pt-3'>
                    {heroData.description}
                </p>

                <div className="home-heroCard-subtitle flex flex-col 576:flex-row items-center gap-3 mt-4">

                    <Button className="primary-button" text={heroData.buttonText} />

                    <div className="hero-counter-section">
                        <div className="hero-counter-subtext custom-container flex items-center">
                            <div className="hero-counter-card flex items-center gap-2">

                                <h2
                                    ref={counterRef}
                                    className="counter-animate"
                                >
                                    0
                                </h2>
                                <span className="plus-sign">+</span>

                                <p>{heroData.stats.label}</p>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
