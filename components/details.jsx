
function Details({ display, flexDirection, alignItems,
    onClick, service, position, description, Title, image }) {
    return (
        <>
            <div className="service-detail"
                style={{ display, flexDirection, alignItems, position }}>
                <p>{description}</p>
            </div>
        </>
    )
}
export default Details;