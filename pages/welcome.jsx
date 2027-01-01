import Button from "../components/Button";
import { useEffect, useState } from "react";
import ServicePopUp from "../components/cards/ServicepopUp";
import { useNavigate } from "react-router-dom";
import Servicecard from "../components/cards/Servicecard";
import Details from "../components/details";
import Work from "./work";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGlobe, faCode, faDatabase, faLaptopCode } from '@fortawesome/free-solid-svg-icons';

function Welcome() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(null);


  function handleServiceClick(service) {


    if (selectedService === service.id) {
      setSelectedService(null)

    }
    else {
      setSelectedService(service.id)
    }

  }





  const Services = [
    {
      id: "1",
      icon: <FontAwesomeIcon icon={faGlobe} />,
      title: "Web Development",
      image: <img src="/images/web-design.jpg" alt="image" />,
      description: 'Mordern responsive website',
      fulldescription: "We build modern,responsive websites that help businesses to establish online presence",
      features: ["Responsive designs",
        "User-friendly interfaces",
        "Cross-browser compatibility",
        "Performance optimisation"
      ]
    },
    {
      id: "2",
      icon: <FontAwesomeIcon icon={faLaptopCode} />,
      title: "Web Applications",
      image: <img src="/images/web-application.jpg" alt="img" />,
      description: 'Intaractive degital experience',
      fulldescription: "We develop web application  that help businesses manage operations,engage users and deliver services efficiently ",
      features: [
        "interactive dashboards.",
        "responsive user interface.",
        "Datamanagement and procesing.",
        "User authenticatin and account management.",
      ]

    },
    {
      id: "3",
      icon: <FontAwesomeIcon icon={faDatabase} />,
      title: "Backend Services",
      image: <img src="/images/backend-service.jpg" alt="image" />,
      description: 'APIs and database systems',
      fulldescription: "We develop backend services using Node.js,Express and PostgreSQL to handle application request and manage data.",
      features: [
        "Request validation.",
        "REST API development.",
        "GET and POST endpoints.",
        "postgreSQL database  intergaration.",

      ]
    },
    {
      id: "4",
      icon: <FontAwesomeIcon icon={faCode} />,
      title: "Castom Systems",
      image: <img src="/images/castom-system.jpg" alt="image" width="200px" height="200px" />,
      description: 'Software tailored to need',
      fulldescription: "We develop custom systems that helps a business to manage it's daily tasks. ",
      features: [
        "Custom components",
        "Intaractive interfaces",
        "Application navigation",
        "Reusable UI components",
      ]



    },

  ]
  const selectedServiceData = Services.find((service => service.id === selectedService));

  const [popupService, setPopupService] = useState(null)

  function handleDetails(service) {
    setPopupService(service)

  }



  return (
    <>
      <div className="home-container">
        <div className="welcome-container">
          <section className="welcome-content">
            <img src="/logo.png" alt="logo" className="logo" />

            <section className="welcome">
              <h1>Welcome to Samir-<span className="highlight1"> Web-Services</span></h1>
              <p>Idea.Create.Implement.</p>
            </section>
            <div className="Btn-Container">
              <Button name="Get in touch"
                backgroundColor="hsl(139, 58%, 91%)"
                color="hsl(140, 29%, 6%)"
                border="2px solid rgba(30, 219, 112, 0.8)"
                onClick={() => navigate("/contacts")}
              />

              <Button name="View work"
                color="#fcfcfc"
                backgroundColor="rgba(30, 219, 112, 0.8)"
                onClick={() => navigate("/projects")}
              />

            </div>


          </section>
          <img src="/img1.jpg" alt="img" width="46%" height="500vh" className="img2" />

        </div >
        <main className="services">
          <Work />
          <section className="service-header">
            <h1>
              OUR SERVICES:
            </h1>
            <h6>
              We create web application and castomised systems,which <span> solves </span>
              occurring digital problems in to solution.
            </h6>

          </section>

          {popupService &&
            <ServicePopUp
              service={popupService}
              onClose={() => setPopupService(null)}
            />

          }
          <div className="card-container">
            {Services.map((service) => (<Servicecard
              backgroundColor=" hsla(105, 7%, 21%, 0.99)"
              key={service.id}
              onClick={() => handleServiceClick(service)}
              border={selectedService === service.id ? "2px solid rgb(0, 99, 0)" : null}
              icon={service.icon}
              title={service.title}
              detail={selectedService === service.id ? (
                <Details
                  service={selectedServiceData}
                  description={service.description}
                />
              ) : null}


              button={<Button
                name="More"
                onClick={(event) => {
                  event.stopPropagation();
                  handleDetails(service);

                }}
              />}
            />))}
          </div>

        </main>

      </div>

    </>
  );
}

export default Welcome;