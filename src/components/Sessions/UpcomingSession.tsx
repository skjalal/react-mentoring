import type { FC, JSX } from "react";
import Button from "../UI/Button";
import type { UpcomingSessionProps } from "../../types/data-types";

const UpcomingSession: FC<UpcomingSessionProps> = ({
  session,
  onCancel,
}): JSX.Element => {
  return (
    <article className="upcoming-session">
      <div>
        <h3>{session.title}</h3>
        <p>{session.summary}</p>
        <time dateTime={new Date(session.date).toISOString()}>
          {new Date(session.date).toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </time>
      </div>
      <p className="actions">
        <Button textOnly onClick={onCancel}>
          Cancel
        </Button>
      </p>
    </article>
  );
};

export default UpcomingSession;
