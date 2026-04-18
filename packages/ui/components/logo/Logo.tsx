import cn from "@calcom/ui/classNames";

export function Logo({
  small,
  icon,
  inline = true,
  className,
  src = "/api/logo",
}: {
  small?: boolean;
  icon?: boolean;
  inline?: boolean;
  className?: string;
  src?: string;
}) {
  return (
    <h3 className={cn("logo", inline && "inline", className)}>
      <strong>
        {icon ? (
          <img className="mx-auto w-9 dark:invert" alt="Cal.diy" title="Cal.diy" src={`${src}?type=icon`} />
        ) : (
          <img
            className={cn(small ? "h-4 w-auto" : "h-5 w-auto", "dark:invert")}
            alt="Cal.diy"
            title="Cal.diy"
            src={src}
          />
        )}
      </strong>
    </h3>
  );
}
