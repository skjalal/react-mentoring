import type { FC, JSX, PropsWithChildren } from "react";
import type { ButtonProps, ButtonLinkProps } from "../../types/data-types";
import { Link } from "react-router";

const isRouterLink = (
  props: ButtonProps | ButtonLinkProps,
): props is ButtonLinkProps => {
  return "to" in props;
};

const Button: FC<PropsWithChildren<ButtonProps | ButtonLinkProps>> = (
  props,
): JSX.Element => {
  if (isRouterLink(props)) {
    const { children, textOnly, ...otherProps } = props;
    return (
      <Link
        className={`button ${textOnly ? "button--text-only" : ""}`}
        {...otherProps}
      >
        {children}
      </Link>
    );
  }
  const { children, textOnly, ...otherProps } = props;
  return (
    <button
      className={`button ${textOnly ? "button--text-only" : ""}`}
      {...otherProps}
    >
      {children}
    </button>
  );
};

export default Button;
