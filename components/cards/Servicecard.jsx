
function Servicecard({ backgroundColor, color,
    width, height, icon, description,
    border, title, button, onClick, detail, service, Number
}) {


    return (
        <div className="Service-card"
            style={{
                backgroundColor,
                color, width,
                height, border,
            }}
            onClick={onClick}
        >
            <h4>{Number}</h4>
            <h1>{icon}</h1>
            <h4>{title}</h4>
            <h6>{detail}</h6>

            <section className="service-button-container ">
                {button}
            </section>


        </div >
    )
}
export default Servicecard;