import {
  Avatar,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import styles from "../styles/CharacterCard.module.css";
import { useCharacterContext } from "@/context/CharacterContext";
import { Character } from "@/app/page";

interface CharacterCardProps {
  character: Character[];
}

const CharacterCard = ({ character }: CharacterCardProps) => {
  const { charterSelected, setCharterSelected } = useCharacterContext();
  const { favorites, addFavorite, removeFavorite } = useCharacterContext();

  const handleClick = (item: Character) => {
    setCharterSelected && setCharterSelected(item);
  };

  return (
    <>
      <Grid size={12}>
        <Grid container spacing={2} px={1}>
          {character && character.length === 0 && (
            <Typography
              fontSize={"20px"}
              color="rgba(255, 255, 255, 1)"
              textAlign={"center"}
              width={"100%"}
            >
              {"No se encontraron personajes"}
            </Typography>
          )}
          {character.map((item) => {
            const isFav = favorites.some((f) => f.id === item.id);

            const isSelected = charterSelected?.id === item.id;
            return (
              <Grid size={{ xs: 12, md: 6 }} key={item.id}>
                <Card
                  className={`${styles.card} ${
                    isSelected ? styles.cardSelected : ""
                  }`}
                  onClick={() => {
                    handleClick(item);
                  }}
                  sx={{
                    background: "rgba(33, 33, 33, 0.8)",

                    color: "white",
                    textAlign: "center",
                    boxShadow: "15px 15px 30px 0px rgba(25, 25, 25, 1)",

                    ":hover": {
                      boxShadow: "15px 15px 30px 0px rgba(25, 25, 25, 1)",
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  <CardContent>
                    <Typography mb={3}>{item.name}</Typography>
                    <Avatar
                      sx={{
                        mx: "auto",
                        mb: 1,
                        width: "145px",
                        height: "145px",
                      }}
                      variant="rounded"
                      src={item.image}
                    />
                    <Button
                      variant="outlined"
                      startIcon={
                        isFav ? (
                          <FavoriteIcon
                            sx={{
                              color: "rgba(118, 221, 0, 1)",
                            }}
                          />
                        ) : (
                          <FavoriteBorderIcon />
                        )
                      }
                      sx={{
                        color: "rgba(255, 255, 255, 1)",
                        ":hover": { color: "rgba(118, 221, 0, 1)" },
                        border: "none",
                      }}
                      onClick={() => {
                        isFav ? removeFavorite(item.id!) : addFavorite(item);
                      }}
                    >
                      Like
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Grid>
    </>
  );
};

export default CharacterCard;
