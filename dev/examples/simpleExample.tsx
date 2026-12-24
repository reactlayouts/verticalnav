import { ReactElement } from "react";
import { ExampleProps } from "./shared";
import {
    createMenuItemComponent,
    NavigationLayout,
} from "../../lib";

const MenuItem = createMenuItemComponent('a');

export function SimpleExample({
    setExampleName,
    ...props
}: ExampleProps<never>): ReactElement {
    return (
      <NavigationLayout
        {...props}
        renderMenuItem={(item) => (
          <MenuItem
            role="button"
            href="#"
            onClick={() => setExampleName(item.exampleName)}
          >
            {item.label}
          </MenuItem>
        )}
        selectItemId={(item) => item.label}
      />
    );
}