import InputSearch from "@/componets/InputSearch";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

jest.mock("@/context/CharacterContext", () => ({
  useCharacterContext: () => ({
    setChartersList: jest.fn(),
    setCharterSelected: jest.fn(),
  }),
}));

jest.mock("@/services/api", () => ({
  fetchCharacters: jest.fn().mockResolvedValue([
    { id: 1, name: "Rick Sanchez" },
    { id: 2, name: "Morty Smith" },
  ]),
  searchCharacterByName: jest
    .fn()
    .mockResolvedValue([{ id: 3, name: "Summer Smith" }]),
}));

describe("InputSearch component", () => {
  test("renderiza el input con label", () => {
    render(<InputSearch />);
    expect(screen.getByLabelText(/Buscar personaje/i)).toBeInTheDocument();
  });

  test("cuando escribo menos de 3 caracteres llama a fetchCharacters", async () => {
    const user = userEvent.setup();
    const { fetchCharacters } = require("@/services/api");

    render(<InputSearch />);
    const input = screen.getByLabelText(/Buscar personaje/i);

    await user.type(input, "Ri"); // solo 2 letras
    expect(fetchCharacters).toHaveBeenCalled();
  });

  test("cuando escribo más de 3 caracteres llama a searchCharacterByName", async () => {
    const user = userEvent.setup();
    const { searchCharacterByName } = require("@/services/api");

    render(<InputSearch />);
    const input = screen.getByLabelText(/Buscar personaje/i);

    await user.type(input, "Rick"); // 4 letras
    expect(searchCharacterByName).toHaveBeenCalledWith("Rick");
  });
});
