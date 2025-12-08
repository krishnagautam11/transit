import { marqueeImages } from "../../data/ClientMarquee"

export const Clients = () => {
    return (
        <div className="clients-wrapper wrapper">
            <div className="clients-section">
                <div className="clients-content">
                    <h2 className="text-center">Our <span className="title-span">Clients</span></h2>

                    <div className="marquee-wrapper overflow-hidden mt-5 mb-5 pt-5 pb-5">
                        <div className="marquee-content flex items-center gap-10">
                            {marqueeImages.map(image => (
                                <img key={image.id} src={image.src} alt="company" />
                            ))}
                            {marqueeImages.map(image => (
                                <img key={`dup-${image.id}`} src={image.src} alt="company" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}