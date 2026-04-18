import cn from "@calcom/ui/classNames";

export function Label(props: JSX.IntrinsicElements["label"]) {
  const { className, ...restProps } = props;
  return (
    <label
      className={cn("text-default text-emphasis mb-2 block text-sm font-medium leading-none", className)}
      {...restProps}>
      {props.children}
    </label>
  );
}
