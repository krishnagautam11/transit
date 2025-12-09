import { ExploreButton } from "../Button/ExploreButton"
import ctaBanner from '../../images/cta-banner.jpg';

export const HomeCta = () => {
    return (
        <div className="home-cta-wrapper wrapper">
            <div className="home-cta-content">

                <div className="home-cta-bg">
                    <img src={ctaBanner} alt="" />
                </div>

                <div className="home-cta-text ">
                    <div className="home-cta-upper-section text-center">
                        <h2 className="text-center">Moving the World, <span className="title-span"> Together.</span></h2>
                        <p className="mt-5">Our global shipping network is developed for our customers. By focusing on delivering best-in-class service to our customers, we are always available to help you with your particular needs and offer you a one-stop-shop solution for your next shipping request.</p>
                        <div className="cta-button mt-5 pt-5">
                            <ExploreButton text="Book From Us!" className="secondary-button" />
                        </div>
                    </div>

                    <div className="home-cta-counter flex flex-col 576:flex-row justify-center items-center text-center">
                        <div className="cta-counter flex flex-col gap-2">
                            <h2>200,000+</h2>
                            <p>MSC Group employees</p>
                        </div>

                        <div className="cta-counter flex flex-col gap-2">
                            <h2>900</h2>
                            <p>vessels</p>
                        </div>

                        <div className="cta-counter flex flex-col gap-2">
                            <h2>27</h2>
                            <p>million TEUs carried annually</p>
                        </div>

                        <div className="cta-counter flex flex-col gap-2">
                            <h2>700</h2>
                            <p>offices</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}