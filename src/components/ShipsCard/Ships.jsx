import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faTwitter, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { faArrowLeft, faArrowRight, faStar } from "@fortawesome/free-solid-svg-icons";

import ship1 from '../../images/ship1.jpg';
import ship2 from '../../images/ship2.jpg';
import ship3 from '../../images/ship3.jpg';
import ship4 from '../../images/ship4.jpg';

export const Ships = () => {


    return (
        <div className=" ship-section wrapper">
            <div className=" ship-content">
                <div className=" ship-title text-center ">
                   
                    <h2 className="cards-h2 pb-5">Our  ships</h2>
                </div>

                <div className=" ship-slider  sm:pt-8 mt-8 991:pt-0 " >

                    <Splide
                        aria-label=" ship Images"
                        options={{
                            type: 'loop',
                            perPage: 1,

                            breakpoints: {

                                768: {
                                    perPage: 1,



                                },
                                991: {
                                    perPage: 1,



                                },
                                1024: {
                                    perPage: 1,
                                    gap: 20,

                                },


                            },
                            focus: 'center',

                            pagination: false,
                            arrows: true,
                            rewind: true,
                            autoplay: false
                            //   interval:5000

                        }}

                        renderControls={() => (
                            <div className="splide__arrows custom-arrows">
                                <button className="splide__arrow splide__arrow--prev">
                                    <FontAwesomeIcon icon={faArrowLeft} />
                                </button>

                                <button className="splide__arrow splide__arrow--next">
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </button>
                            </div>
                        )}

                        className="scroll-animate" data-anim="fade-in" data-delay="0.3s"
                    >


                        <SplideSlide className=" ship-splideSlider flex flex-col justify-center items-center" >
                            <div className=" ship-slider-content p-6">
                                <div className=" ship-slider-slides flex gap-5 items-center">
                                    <div className=" ship-spildeImg ">
                                        <img src={ ship4} alt="Naomi Bella" className=" ship-splideImage" />
                                    </div>

                                </div>
                                <div className=" ship-description mt-4 pt-3">
                                    <h3>Ship - HeavyLoad 141</h3>
                                    {/* <p className='cards-p'>Lorem ipsum dolor sit amet elit. Sed efficitur quis purus ut interdum aliquam dolor eget urna. Nam volutpat libero sit amet leo cursus, ac viverra eros morbi quis quam mi.</p> */}
                                </div>
                                
                            </div>
                        </SplideSlide>

                        <SplideSlide className=" ship-splideSlider flex flex-col justify-center items-center">
                            <div className=" ship-slider-content p-6">
                                <div className=" ship-slider-slides flex gap-5 items-center">
                                    <div className=" ship-spildeImg ">
                                        <img src={ ship1} alt="Naomi Bella" className=" ship-splideImage" />
                                    </div>

                                   

                                </div>
                                <div className=" ship-description mt-4 pt-3">
                                    <h3>Ship - LoadedMortega</h3>
                                    {/* <p className='cards-p'>Lorem ipsum dolor sit amet elit. Sed efficitur quis purus ut interdum aliquam dolor eget urna. Nam volutpat libero sit amet leo cursus, ac viverra eros morbi quis quam mi.</p> */}
                                </div>

                            </div>
                        </SplideSlide>

                        <SplideSlide className=" ship-splideSlider flex flex-col justify-center items-center">
                            <div className=" ship-slider-content p-6">
                                <div className=" ship-slider-slides flex gap-5 items-center">
                                    <div className=" ship-spildeImg ">
                                        <img src={ ship2} alt="Naomi Bella" className=" ship-splideImage" />
                                    </div>


                                </div>
                                <div className=" ship-description mt-4 pt-3">
                                    <h3>Ship - LightWeight Arena</h3>
                                    {/* <p className='cards-p'>Lorem ipsum dolor sit amet elit. Sed efficitur quis purus ut interdum aliquam dolor eget urna. Nam volutpat libero sit amet leo cursus, ac viverra eros morbi quis quam mi.</p> */}
                                </div>

                            </div>
                        </SplideSlide>

                        <SplideSlide className=" ship-splideSlider flex flex-col justify-center items-center">
                            <div className=" ship-slider-content p-6">
                                <div className=" ship-slider-slides flex gap-5 items-center">
                                    <div className=" ship-spildeImg ">
                                        <img src={ ship3} alt="Naomi Bella" className=" ship-splideImage" />
                                    </div>

                                   

                                </div>
                                <div className=" ship-description mt-4 pt-3">
                                    <h3>Ship - Compact Dzero</h3>
                                    {/* <p className='cards-p'>Lorem ipsum dolor sit amet elit. Sed efficitur quis purus ut interdum aliquam dolor eget urna. Nam volutpat libero sit amet leo cursus, ac viverra eros morbi quis quam mi.</p> */}
                                </div>

                            </div>
                        </SplideSlide>

                    </Splide>
                </div>
            </div>
        </div>
    );
};
