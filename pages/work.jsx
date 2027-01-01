import Card from "../components/cards/Servicecard"
import Button from "../components/Button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComment, faClipboardList, faFlask, faCode, faPenRuler, faRocket, faSubscript, faUserNinja, faBrain, faLightbulb } from "@fortawesome/free-solid-svg-icons";

function Work(packages) {

    return (
        <>
            <div className="work-container">
                <section className="work-title-container">
                    <section className="work-title">
                        <h1>HOW DO WE WORK ?</h1>
                        <p>We value you as our client in bringing your Idea to real life technical solution. </p>
                    </section>


                </section>
                <section className="Work-content">
                    <Card
                        className="work-card"
                        Number="1."
                        title="Discover"
                        detail="Understanding your needs."
                        icon={<FontAwesomeIcon icon={faLightbulb}
                            color="#10B981"
                        />}
                        border="1px solid #b9f7f1" />
                    <Card
                        className="work-card"
                        Number="2."
                        title="Plan"
                        detail="Defining the solution."
                        border="1px solid #b9f7f1"
                        icon={<FontAwesomeIcon icon={faClipboardList}
                            color="#10B981"
                        />}
                    />
                    <Card
                        className="work-card"
                        Number="3."
                        title="Build"
                        detail="Development & review."
                        icon={<FontAwesomeIcon icon={faCode}
                            color="#10B981"
                        />}
                        border="1px solid #b9f7f1" />
                    <Card
                        className="work-card"
                        Number="4."
                        title="Testing"
                        detail="Checking quality and functionality."
                        icon={<FontAwesomeIcon icon={faFlask}
                            color="#10B981" />}
                        border="1px solid #b9f7f1" />

                </section>

            </div>
        </>
    )
}
export default Work