"use client";

import { Character } from "@/app/page";
import { createContext, useContext, useState, ReactNode } from "react";
interface CharacterContextType {
  chartersList: Character[];
  setChartersList: (charters: Character[]) => void;
  charterSelected: Character | null;
  setCharterSelected?: (charter: Character | null) => void;
  favorites: Character[];
  addFavorite: (char: Character) => void;
  removeFavorite: (id: number) => void;
}

const CharacterContext = createContext<CharacterContextType | undefined>(
  undefined
);

export function CharacterProvider({ children }: { children: ReactNode }) {
  const [charterSelected, setCharterSelected] = useState<Character | null>(
    null
  );
  const [favorites, setFavorites] = useState<Character[]>([]);
  const [chartersList, setChartersList] = useState<Character[]>([]);

  const addFavorite = (char: Character) => {
    setFavorites((prev) =>
      prev.find((item) => item.id === char.id) ? prev : [...prev, char]
    );
  };

  const removeFavorite = (id: number) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <CharacterContext.Provider
      value={{
        chartersList,
        charterSelected,
        favorites,
        setChartersList,
        setCharterSelected,
        addFavorite,
        removeFavorite,
      }}
    >
      {children}
    </CharacterContext.Provider>
  );
}

export function useCharacterContext() {
  const context = useContext(CharacterContext);
  if (!context)
    throw new Error(
      "useCharacterContext must be used within CharacterProvider"
    );
  return context;
}
