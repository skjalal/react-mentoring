import type { FC, JSX } from "react";
import Button from "../UI/Button";
import type { SessionItemProps } from "../../types/data-types";

const SessionItem: FC<SessionItemProps> = ({
  image,
  title,
  summary,
  id,
}): JSX.Element => {
  return (
    <article className="session-item">
      <img src={image} alt={title} />
      <div className="session-data">
        <div>
          <h3>{title}</h3>
          <p>{summary}</p>
        </div>
        <p className="actions">
          <Button to={id}>Learn More</Button>
        </p>
      </div>
    </article>
  );
};

export default SessionItem;
