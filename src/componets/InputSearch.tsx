"use strict";
import { InputAdornment, styled, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useState } from "react";
import { fetchCharacters, searchCharacterByName } from "@/services/api";
import { Character } from "@/app/page";
import { useCharacterContext } from "@/context/CharacterContext";

const CustomInput = styled(TextField)({
  ".MuiInputBase-input": {
    color: "rgba(118, 221, 0, 1)",
  },
  ".MuiFormLabel-root": {
    color: "rgba(118, 221, 0, 0.5)",
  },
  "& label.Mui-focused": {
    color: "rgba(118, 221, 0, 1)",
  },
  "& .MuiInput-underline:after": {
    borderBottomColor: "rgba(118, 221, 0, 1)",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "rgba(118, 221, 0, .5)",
    },
    "&:hover fieldset": {
      borderColor: "rgba(118, 221, 0, 1)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "rgba(118, 221, 0, 1)",
    },
    "& .MuiSvgIcon-root :focus": {
      color: "rgba(118, 221, 0, 1)",
      transform: "scale(1.1)",
      transition: "all 0.3s ease",
    },
    "& .MuiSvgIcon-root": {
      color: "rgba(118, 221, 0, 0.5)",
      transition: "all 0.3s ease",
    },
  },
});
const InputSearch = () => {
  const [query, setQuery] = useState("");
  const { setChartersList, setCharterSelected } = useCharacterContext();
  const loadCharacters = async () => {
    const data: Character[] | undefined = await fetchCharacters();
    setChartersList(data || []);
    if (setCharterSelected) {
      console.log("data", data ? [0] : null);
      setCharterSelected(data ? data[0] : null);
    }
  };
  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 3) {
      // evita llamadas por cada letra
      const data = await searchCharacterByName(value);
      setChartersList(data || null);
      console.log("Resultados:", data);
    } else {
      loadCharacters();
    }
  };

  return (
    <CustomInput
      id="outlined-basic"
      label="Buscar personaje"
      variant="outlined"
      value={query}
      onChange={handleSearch}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        },
      }}
    />
  );
};

export default InputSearch;
