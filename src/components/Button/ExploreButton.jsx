import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleRight } from '@fortawesome/free-solid-svg-icons'

export const ExploreButton = ({className, text }) => {
    return (
        <>
            <button className={`btn ${className} px-4 py-3 `}><FontAwesomeIcon icon={faAngleRight} className='rightArrow' /> {text}</button>
            
        </>
    )
}