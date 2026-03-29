import { fireEvent, render, screen } from "@testing-library/react";

import { SearchCombobox } from "@/components/search-combobox";

describe("SearchCombobox", () => {
  it("lets keyboard users select a suggestion", () => {
    const onSelect = jest.fn();

    render(
      <SearchCombobox
        label="Catalog search"
        onChange={() => undefined}
        onSelect={onSelect}
        placeholder="Search"
        suggestions={["Trail shoe", "Training pack"]}
        value="tra"
      />,
    );

    const input = screen.getByRole("combobox");
    fireEvent.focus(input);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(onSelect).toHaveBeenCalledWith("Trail shoe");
  });
});
