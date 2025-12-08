import aboutImg from '../../images/about-Img.jpg'
import { Button } from '../Button/Button'

export const AboutCard = () => {
    return (

        <div className="about-card-wrapper wrapper">
            <div className="about-card-content custom-container ">
                <h2 className='text-center'>About <span className='title-span'>Us</span></h2>

                <div className="about-cards mt-5 p-5">
                    <div className="about-card flex flex-col lg:flex-row ">
                        <div className="about-card-text gap-5 w-full lg:w-50">
                            <p>We build long-term partnerships with our customers because we share their passion for transporting cargo safely, efficiently and sustainably around the world.
                                There are many cogs in the wheels of global trade. What happens if something goes wrong? The COVID-19 pandemic has put global supply chains under untold pressure. We're proud of our people's resilience and flexibility, and of our ability to innovate and problem-solve for customers at this exceptional time.
                            </p>
                            <div className="about-card-button mt-5">
                                <Button text="Read more" className="primary-button" />
                            </div>
                        </div>

                        <div className="about-card-img w-full lg:w-50">
                            <img src={aboutImg} alt="" />
                        </div>


                    </div>
                </div>
            </div>
        </div>
    )
}