import Button from "../Button";
import { useEffect } from "react";
function ServicePopUp({ service, onClose }) {

    const features = service.features.map((feature, index) => (
        <li key={index}>{feature}</li>
    ))

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };

    }, []);


    return (

        <>
            <div className="popUp-overlay"
                onClick={onClose}
            >
                <div className="popUp-Content"
                    onClick={(event) => event.stopPropagation()}>
                    <div className="popUp-Image">
                        {service.image}
                    </div>
                    <div className="popUp-details">
                        <h1>{service.title}</h1>
                        <h6>{service.description}</h6>
                        <p>{service.fulldescription}</p>
                        <section>
                            <ul>{features}</ul>
                            <Button
                                name="Close"
                                onClick={onClose}
                                backgroundColor="rgba(30, 219, 112, 0.8)"
                                borderRadius="10px"
                                color="#ff0202" />
                        </section>

                    </div>

                </div>

            </div>


        </>
    )
}

export default ServicePopUp;