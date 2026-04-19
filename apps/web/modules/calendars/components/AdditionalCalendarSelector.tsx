import type { FunctionComponent, SVGProps } from "react";

import { useLocale } from "@calcom/lib/hooks/useLocale";
import { trpc } from "@calcom/trpc/react";
import { Button } from "@calcom/ui/components/button";
import {
  Dropdown,
  DropdownItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@calcom/ui/components/dropdown";

interface AdditionalCalendarSelectorProps {
  isPending?: boolean;
}

const AdditionalCalendarSelector = ({ isPending }: AdditionalCalendarSelectorProps): JSX.Element | null => {
  const { t } = useLocale();
  const [data] = trpc.viewer.apps.integrations.useSuspenseQuery({ variant: "calendar", onlyInstalled: true });

  const options = data.items.map((item) => ({
    label: item.name,
    slug: item.slug,
    image: item.logo,
    type: item.type,
  }));
  options.push({
    label: "Add new calendars",
    slug: "add-new",
    image: "",
    type: "new_other",
  });

  return (
    <Dropdown modal={false}>
      <DropdownMenuTrigger asChild>
        <Button StartIcon="plus" color="secondary" {...(isPending && { loading: isPending })}>
          {t("add")}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <span>Sorry Jack Should have added calendar integrations already</span>
      </DropdownMenuContent>
    </Dropdown>
  );
};

export default AdditionalCalendarSelector;
