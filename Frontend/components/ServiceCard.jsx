import {
  BsCodeSlash,
  BsGraphUpArrow,
  BsMegaphone,
  BsPalette,
  BsPhone,
  BsRocketTakeoff
} from "react-icons/bs";

const iconMap = {
  BsCodeSlash,
  BsGraphUpArrow,
  BsMegaphone,
  BsPalette,
  BsPhone,
  BsRocketTakeoff
};

const ServiceCard = ({ service }) => {
  const IconComponent = iconMap[service.icon] || BsCodeSlash;

  return (
    <article className="glass-card service-card h-100 animate-fade-up">
      <div className="icon-badge">
        <IconComponent />
      </div>
      <h4>{service.title}</h4>
      <p>{service.description}</p>
    </article>
  );
};

export default ServiceCard;
