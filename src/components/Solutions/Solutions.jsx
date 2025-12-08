import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleRight } from '@fortawesome/free-solid-svg-icons'
import solutionImg1 from '../../images/cargo-solution.jpg'
import solutionImg2 from '../../images/shipping-solution.jpg'
import solutionImg3 from '../../images/digital-solution.jpg'
import { ExploreButton } from '../Button/ExploreButton'

export const Solutions = () => {

    return (
        <div className="solutions-wrapper wrapper">
            <div className="solutions-content custom-container">
                <h2 className="text-center mb-5">Our <span className='title-span'>Solutions</span></h2>
                <div className="solutions-cards mt-5 pt-5">
                    <div className="solution-card-wrapper flex flex-col gap-2 lg:flex-row">
                        <div className="solution-card">
                            <img src={solutionImg2} alt="" className='solutionImages' />
                            <div className="solution-card-text">
                                <h3>Shipping Solutions</h3>
                                <div className="solution-card-mini-text mt-8 pt-8">
                                    <p><FontAwesomeIcon icon={faAngleRight} className='rightArrow' /> Dry Cargo</p>
                                    <p><FontAwesomeIcon icon={faAngleRight} className='rightArrow' /> Refeer Cargo</p>
                                    <p><FontAwesomeIcon icon={faAngleRight} className='rightArrow' /> Project Cargo</p>
                                </div>
                            </div>

                        </div>

                        <div className="solution-card">
                            <img src={solutionImg3} alt="" className='solutionImages' />
                            <div className="solution-card-text">
                                <h3>Digital Business Solutions</h3>
                                <div className="solution-card-mini-text mt-8 pt-8">
                                    <p><FontAwesomeIcon icon={faAngleRight} className='rightArrow' /> ebl</p>
                                    <p><FontAwesomeIcon icon={faAngleRight} className='rightArrow' /> Direct Integration</p>
                                    <p><FontAwesomeIcon icon={faAngleRight} className='rightArrow' /> Smart Containers</p>
                                    <p><FontAwesomeIcon icon={faAngleRight} className='rightArrow' /> iReefer</p>
                                </div>

                            </div>

                        </div>

                        <div className="solution-card">
                            <img src={solutionImg1} alt="" className='solutionImages' />
                            <div className="solution-card-text">
                                <h3>Cargo Cover Solutions</h3>
                                <div className="solution-card-mini-text mt-8 pt-8">
                                    <p><FontAwesomeIcon icon={faAngleRight} className='rightArrow' /> Extended Protection</p>
                                    <p><FontAwesomeIcon icon={faAngleRight} className='rightArrow' /> Marine Cargo Insurance</p>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>

                <div className='solutions-button flex justify-center mt-8'>
                    <ExploreButton text="See in details"className="secondary-button"/>
                </div>
            </div>

        </div>
    )
}