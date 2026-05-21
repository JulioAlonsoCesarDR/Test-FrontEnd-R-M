import CharacterCard from "@/componets/CharacterCard";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Mock del contexto
const mockSetCharterSelected = jest.fn();
const mockAddFavorite = jest.fn();
const mockRemoveFavorite = jest.fn();

jest.mock("@/context/CharacterContext", () => ({
  useCharacterContext: () => ({
    charterSelected: { id: 2, name: "Morty Smith" }, // personaje seleccionado
    setCharterSelected: mockSetCharterSelected,
    favorites: [{ id: 1, name: "Rick Sanchez" }], // Rick ya es favorito
    addFavorite: mockAddFavorite,
    removeFavorite: mockRemoveFavorite,
  }),
}));

describe("CharacterCard component", () => {
  test("muestra mensaje cuando no hay personajes", () => {
    render(<CharacterCard character={[]} />);
    expect(
      screen.getByText(/No se encontraron personajes/i)
    ).toBeInTheDocument();
  });

  test("renderiza personajes con nombre e imagen", () => {
    const characters = [
      { id: 1, name: "Rick Sanchez", image: "rick.png" },
      { id: 2, name: "Morty Smith", image: "morty.png" },
    ];
    render(<CharacterCard character={characters} />);

    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
    expect(screen.getByText("Morty Smith")).toBeInTheDocument();

    // Avatar con src correcto
    expect(screen.getByRole("img", { name: /rick sanchez/i })).toHaveAttribute(
      "src",
      "rick.png"
    );
  });

  test("al hacer click en una tarjeta llama a setCharterSelected", async () => {
    const user = userEvent.setup();
    const characters = [{ id: 3, name: "Summer Smith", image: "summer.png" }];
    render(<CharacterCard character={characters} />);

    const card = screen.getByText("Summer Smith");
    await user.click(card);

    expect(mockSetCharterSelected).toHaveBeenCalledWith({
      id: 3,
      name: "Summer Smith",
      image: "summer.png",
    });
  });

  test("si el personaje es favorito, el botón Like llama a removeFavorite", async () => {
    const user = userEvent.setup();
    const characters = [{ id: 1, name: "Rick Sanchez", image: "rick.png" }];
    render(<CharacterCard character={characters} />);

    const likeButton = screen.getByRole("button", { name: /like/i });
    await user.click(likeButton);

    expect(mockRemoveFavorite).toHaveBeenCalledWith(1);
  });

  test("si el personaje no es favorito, el botón Like llama a addFavorite", async () => {
    const user = userEvent.setup();
    const characters = [{ id: 4, name: "Beth Smith", image: "beth.png" }];
    render(<CharacterCard character={characters} />);

    const likeButton = screen.getByRole("button", { name: /like/i });
    await user.click(likeButton);

    expect(mockAddFavorite).toHaveBeenCalledWith({
      id: 4,
      name: "Beth Smith",
      image: "beth.png",
    });
  });
});
