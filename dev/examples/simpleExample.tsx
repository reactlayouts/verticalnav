import { ReactElement } from "react";
import type { ExampleProps } from "./types";
import {
    createNavItemComponent,
    NavigationLayout,
} from "../../lib";

const NavItem = createNavItemComponent('a');

export function SimpleExample({
    setExampleName,
    ...props
}: ExampleProps<never>): ReactElement {
    return (
      <NavigationLayout
        {...props}
        renderNavItem={(item) => (
          <NavItem
            role="button"
            href="#"
            onClick={() => setExampleName(item.exampleName)}
          >
            {item.label}
          </NavItem>
        )}
        selectItemId={(item) => item.label}
      />
    );
}