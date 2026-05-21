import ListFav from "@/componets/ListFav";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Mock del contexto
const mockSetCharterSelected = jest.fn();

jest.mock("@/context/CharacterContext", () => ({
  useCharacterContext: () => ({
    favorites: [
      { id: 1, name: "Rick Sanchez" },
      { id: 2, name: "Morty Smith" },
    ],
    setCharterSelected: mockSetCharterSelected,
  }),
}));

describe("ListFav component", () => {
  test("renderiza el botón FAVS", () => {
    render(<ListFav />);
    expect(screen.getByRole("button", { name: /favs/i })).toBeInTheDocument();
  });

  test("abre el menú al hacer click en el botón", async () => {
    const user = userEvent.setup();
    render(<ListFav />);

    const button = screen.getByRole("button", { name: /favs/i });
    await user.click(button);

    // Verifica que los favoritos aparecen en el menú
    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
    expect(screen.getByText("Morty Smith")).toBeInTheDocument();
  });

  test("al seleccionar un favorito llama a setCharterSelected", async () => {
    const user = userEvent.setup();
    render(<ListFav />);

    const button = screen.getByRole("button", { name: /favs/i });
    await user.click(button);

    const rickItem = screen.getByText("Rick Sanchez");
    await user.click(rickItem);

    expect(mockSetCharterSelected).toHaveBeenCalledWith({
      id: 1,
      name: "Rick Sanchez",
    });
  });
});
