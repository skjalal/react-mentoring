import { useEffect, useRef, type FC, type JSX, type SubmitEvent } from "react";
import { useSessionsContext } from "../../store/SessionsContext";
import type { BookSessionProps, ModalHandle } from "../../types/data-types";
import Modal from "../UI/Modal";
import Input from "../UI/Input";
import Button from "../UI/Button";

const BookSession: FC<BookSessionProps> = ({
  session,
  onDone,
}): JSX.Element => {
  const modal = useRef<ModalHandle>(null);
  const sessionsCtx = useSessionsContext();

  useEffect(() => modal.current?.open(), []);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    console.log(data);
    sessionsCtx.bookSession(session);
    onDone();
  };

  return (
    <Modal ref={modal} onClose={onDone}>
      <h2>Book Session</h2>
      <form onSubmit={handleSubmit}>
        <Input label="Your name" id="name" name="name" type="text" />
        <Input label="Your email" id="email" name="email" type="email" />
        <p className="actions">
          <Button type="button" textOnly onClick={onDone}>
            Cancel
          </Button>
          <Button>Book Session</Button>
        </p>
      </form>
    </Modal>
  );
};

export default BookSession;
