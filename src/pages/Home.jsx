import { AboutCard } from "../components/AboutCard/AboutCard"
import { Clients } from "../components/Clients/Clients"
import { HomeCta } from "../components/CtaBanner/HomeCta"
import { HeroCard } from "../components/HeroCard/HeroCard"
import { Solutions } from "../components/Solutions/Solutions"
import { Testimonial } from "../components/Testimonial/Testimonial"
import {Footer} from "../components/Footer/Footer"
import { Form } from "../components/Form/Form"
import { Ships } from "../components/ShipsCard/Ships"

export const Home = () => {
    return (
        <div className="home-page-wrapper">
            <HeroCard />

            <AboutCard />
            <Clients />
            <Solutions />
            <Ships/>
            <Testimonial/>
            <HomeCta/>
            <Form/>

           <Footer/>


        </div>
    )
}