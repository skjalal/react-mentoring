import type { FC, JSX } from "react";
import type { InputProps } from "../../types/data-types";

const Input: FC<InputProps> = ({ label, id, ...props }): JSX.Element => {
  return (
    <div className="control">
      <label htmlFor={id}>{label}</label>
      <input id={id} {...props} />
    </div>
  );
};

export default Input;
