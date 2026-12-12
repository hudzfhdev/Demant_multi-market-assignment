import { Chip } from "@/components/chip";
import { expect, test } from "vitest";
import { render } from "@testing-library/react";

test("Chip to display its children", async () => {
  const screen = render(<Chip>Hello</Chip>);
  expect(screen.getByText("Hello")).toBeDefined();
});
