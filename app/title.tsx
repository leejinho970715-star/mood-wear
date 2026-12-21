import {
  Children,
  isValidElement,
  useRef,
  type ReactNode,
  type CSSProperties,
} from "react";
import { useInView } from "framer-motion";

export function Title({
  children,
  primary = false,
}: {
  children: ReactNode;
  primary?: boolean;
}) {
  const Heading = primary ? "h1" : "h2";
  const ref = useRef<HTMLHeadingElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.15 });
  let index = 0;
  let label = "";
  function typeset(nodes: ReactNode): ReactNode {
    return Children.map(nodes, (child) => {
      if (isValidElement<{ children: ReactNode }>(child)) {
        if (child.type === "br") {
          label += " ";
          return child;
        }
        if (child.type === "i") return <i>{typeset(child.props.children)}</i>;
        if (child.type === "img") return child;
        return typeset(child.props.children);
      }
      if (typeof child !== "string") return child;
      label += child;
      return child.split(/(\s+)/).map((word, pos) =>
        !word.trim() ? (
          word
        ) : (
          <span key={pos} className="titleWord">
            {Array.from(word, (letter) => {
              const i = index++;
              return (
                <span key={i} style={{ "--n": i } as CSSProperties}>
                  {letter}
                </span>
              );
            })}
          </span>
        ),
      );
    });
  }
  const content = typeset(children);
  return (
    <Heading
      ref={ref}
      className="typeTitle"
      data-visible={visible}
      aria-label={label}
    >
      <span aria-hidden="true" key={label}>
        {content}
      </span>
    </Heading>
  );
}
