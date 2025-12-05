import { Button } from '../Button/Button';
import { VideoBg } from '../videoBg/VideoBg';

export const HeroCard = () => {

    return (
        <div className="homePage-heroCard-wrapper">

            <VideoBg />

            <div className='home-heroCard-content '>
                <span className='heroCard-tagline py-5'>Where Efficiency Meets the Ocean.</span>
                <h1 className='heroCard-title pt-5'>Powering Global Trade by Sea.</h1>
                <p className='heroCard-description pt-3'>We specialize in optimizing your supply chain through dedicated ship and vessel transport, ensuring timely and cost-effective delivery of freight worldwide.</p>

                <div className="home-heroCard-subtitle flex gap-3">

                    <Button  className="primary-button" text="Book Now" />

                    <div className="hero-counter-section">
                        <div className="hero-counter-subtext custom-container flex items-center ">
                            <div className="hero-counter-card flex items-center gap-2 ">
                                <h2 className="counter-animate" data-target="694" data-duration="3500">0</h2>
                                <p>Happy Customers</p>
                            </div>

                        </div>
                    </div>



                </div>
            </div>

        </div>
    )
}