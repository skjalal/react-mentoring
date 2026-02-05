import { useEffect, useRef, type FC, type JSX } from "react";

import Modal from "../UI/Modal";
import UpcomingSession from "./UpcomingSession";
import { useSessionsContext } from "../../store/SessionsContext";
import Button from "../UI/Button";
import type {
  ModalHandle,
  UpcomingSessionsProps,
} from "../../types/data-types";

const UpcomingSessions: FC<UpcomingSessionsProps> = ({
  onClose,
}): JSX.Element => {
  const modal = useRef<ModalHandle>(null);
  const sessionsCtx = useSessionsContext();

  useEffect(() => modal.current?.open(), []);

  const handleCancelSession = (sessionId: string) =>
    sessionsCtx.cancelSession(sessionId);
  const hasSessions = sessionsCtx.upcomingSessions.length > 0;

  return (
    <Modal ref={modal} onClose={onClose}>
      <h2>Upcoming Sessions</h2>
      {hasSessions && (
        <ul>
          {sessionsCtx.upcomingSessions.map((session) => (
            <li key={session.id}>
              <UpcomingSession
                session={session}
                onCancel={() => handleCancelSession(session.id)}
              />
            </li>
          ))}
        </ul>
      )}
      {!hasSessions && <p>No upcoming sessions.</p>}
      <p className="actions">
        <Button onClick={onClose}>Close</Button>
      </p>
    </Modal>
  );
};

export default UpcomingSessions;
