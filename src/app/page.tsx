"use client";
import { useEffect, useState } from "react";
import { fetchCharacters } from "../services/api";
import CharacterCard from "@/componets/CharacterCard";
import { Box, Grid } from "@mui/material";
import styles from "../styles/CharacterCard.module.css";
import InputSearch from "@/componets/InputSearch";
import DetailCharter from "../componets/DetailCharter";
import ListFav from "../componets/ListFav";
import { useCharacterContext } from "../context/CharacterContext";

export interface Character {
  id?: number;
  name?: string;
  status?: string;
  species?: string;
  type?: string;
  gender?: string;
  origin?: {
    name?: string;
    url?: string;
  };
  location?: {
    name?: string;
    url?: string;
  };
  image?: string;
  episode?: string[];
  url?: string;
  created?: string;
}

export default function Home() {
  const { setCharterSelected, setChartersList, chartersList } =
    useCharacterContext();

  const loadCharacters = async () => {
    const data: Character[] | undefined = await fetchCharacters();
    setChartersList(data || []);
    if (setCharterSelected) {
      console.log("data", data ? [0] : null);
      setCharterSelected(data ? data[0] : null);
    }
  };

  useEffect(() => {
    loadCharacters();
  }, [setCharterSelected]);

  if (!chartersList || chartersList.length === 0) {
    return null;
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        color: "white",
        p: { xs: 2, md: 4 },
        backgroundImage: "url(./background.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "right",
        backgroundRepeat: "no-repeat",
        display: "flex",
        flexDirection: "column",
        alignContent: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <Box display={"flex"}>
        <Box
          component="img"
          src="/rm.png"
          alt="Rick and Morty background"
          sx={{
            borderRadius: 2,
            boxShadow: 3,
            width: 332,
            height: 95,
            opacity: 1,
          }}
          mx={"auto"}
        />
      </Box>

      {/* Main layout con Grid */}
      <Grid
        container
        px={1}
        width={"auto"}
        spacing={0}
        className={styles.cardContent}
        sx={{
          mx: { xs: 0, md: 20 },
        }}
        p={0}
      >
        {/* Left Panel -  Profile */}
        <DetailCharter />
        {/* Right Panel - Character Selector */}
        <Grid
          size={{ xs: 12, md: 6 }}
          container
          spacing={3}
          sx={{ overflowY: "scroll" }}
          height={"75vh"}
          position={"relative"}
          p={3}
        >
          <Grid size={12} display={"flex"} justifyContent={"center"} mt={1}>
            <InputSearch />
          </Grid>
          <CharacterCard character={chartersList} />

          <Grid position={"sticky"} mx={"auto"} bottom={0} zIndex={1300}>
            <ListFav />
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
