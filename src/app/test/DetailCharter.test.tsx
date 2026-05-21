import DetailCharter from "@/componets/DetailCharter";
import { render, screen } from "@testing-library/react";

// Mock del contexto
jest.mock("@/context/CharacterContext", () => ({
  useCharacterContext: () => ({
    charterSelected: {
      id: 1,
      name: "Rick Sanchez",
      status: "Alive",
      species: "Human",
      gender: "Male",
      image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
      origin: { name: "Earth (C-137)" },
      location: { name: "Citadel of Ricks" },
      episode: ["Ep1", "Ep2", "Ep3"],
    },
  }),
}));

describe("DetailCharter component", () => {
  test("renderiza nombre y especie", () => {
    render(<DetailCharter />);
    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
    expect(screen.getByText("Human")).toBeInTheDocument();
  });

  test("renderiza detalles de origen, ubicación, género y episodios", () => {
    render(<DetailCharter />);
    expect(screen.getByText("Origin")).toBeInTheDocument();
    expect(screen.getByText("Earth (C-137)")).toBeInTheDocument();

    expect(screen.getByText("Location")).toBeInTheDocument();
    expect(screen.getByText("Citadel of Ricks")).toBeInTheDocument();

    expect(screen.getByText("Gender")).toBeInTheDocument();
    expect(screen.getByText("Male")).toBeInTheDocument();

    expect(screen.getByText("Episodes")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  test("renderiza el estado Alive", () => {
    render(<DetailCharter />);
    expect(screen.getByText("Alive")).toBeInTheDocument();
  });
});
