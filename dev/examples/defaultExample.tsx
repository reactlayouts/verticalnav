import { ReactElement } from "react";
import type { ExampleProps } from "./types";
import {
    createBottomNavItemComponent,
    createNavItemComponent,
    NavigationLayout,
} from "../../lib";

const NavItem = createNavItemComponent('button');
const BottomNavItem = createBottomNavItemComponent('button');

export function DefaultExample({
    setExampleName,
    ...props
}: ExampleProps<{
    label: string;
}>): ReactElement {
    return (
      <NavigationLayout
        {...props}
        renderNavItem={(item) => (
          <NavItem
            type="button"
            onClick={() => setExampleName(item.exampleName)}
          >
            {item.label}
          </NavItem>
        )}
        selectItemId={(item) => item.label}

        bottomNavButtonContent={"Open bottom nav"}
        bottomNavItems={[
          { label: 'Bottom A' },
          { label: 'Bottom B' },
          { label: 'Bottom C' },
        ]}
        renderBottomNavItem={(item) => (
          <BottomNavItem>{item.label}</BottomNavItem>
        )}
        selectBottomItemId={(item) => item.label}
      />
    );
}