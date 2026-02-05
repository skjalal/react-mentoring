import type { FC, JSX } from "react";
import SessionItem from "./SessionItem";
import type { SessionsListProps } from "../../types/data-types";

const SessionsList: FC<SessionsListProps> = ({ sessions }): JSX.Element => {
  return (
    <ul id="sessions-list">
      {sessions.map((session) => (
        <li key={session.id}>
          <SessionItem {...session} />
        </li>
      ))}
    </ul>
  );
};

export default SessionsList;
