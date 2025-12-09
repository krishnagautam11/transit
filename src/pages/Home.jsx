import { AboutCard } from "../components/AboutCard/AboutCard"
import { Clients } from "../components/Clients/Clients"
import { HomeCta } from "../components/CtaBanner/HomeCta"
import { HeroCard } from "../components/HeroCard/HeroCard"
import { Solutions } from "../components/Solutions/Solutions"
import { Testimonial } from "../components/Testimonial/Testimonial"
// import {Footer} from "../components/Footer/Footer"

export const Home = () => {
    return (
        <div className="home-page-wrapper">
            <HeroCard />

            {/* <div className="hero-spacer"></div> */}


            <AboutCard />
            <Clients />
            <Solutions />
            <Testimonial/>
            <HomeCta/>

           {/* <Footer/> */}


        </div>
    )
}