import {
  useImperativeHandle,
  useRef,
  type FC,
  type JSX,
  type PropsWithChildren,
} from "react";
import { createPortal } from "react-dom";
import type { ModalProps } from "../../types/data-types";

const Modal: FC<PropsWithChildren<ModalProps>> = ({
  ref,
  children,
  onClose,
}): JSX.Element => {
  const dialog = useRef<HTMLDialogElement>(null);
  useImperativeHandle(ref, () => {
    return {
      open: () => {
        if (dialog.current) {
          dialog.current.showModal();
        }
      },
    };
  });
  return createPortal(
    <dialog ref={dialog} className="modal" onClose={onClose}>
      {children}
    </dialog>,
    document.getElementById("modal-root")!,
  );
};

export default Modal;
