import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import { useCharacterContext } from "@/context/CharacterContext";
import { JSX } from "react";
import styles from "../styles/CharacterCard.module.css";

type TextDetailProps = {
  name: string;
  prop: string;
  center?: boolean;
};

function TextDetail({
  name,
  prop,
  center = true,
}: TextDetailProps): JSX.Element {
  return (
    <>
      <Grid
        container
        alignItems={center ? "center" : "baseline"}
        spacing={0}
        flexDirection={"column"}
      >
        <Typography fontSize={"20px"} color="rgba(118, 221, 0, 1)">
          {name}
        </Typography>
        <Typography fontSize={"16px"} color="rgba(255, 255, 255, 1)">
          {prop}
        </Typography>
      </Grid>
    </>
  );
}

const DetailCharter = () => {
  const { charterSelected } = useCharacterContext();

  return (
    <Grid
      size={{ xs: 12, md: 6 }}
      sx={{ height: "-webkit-fill-available" }}
      minHeight={"50vh"}
      zIndex={1300}
    >
      <Box
        sx={{
          position: "relative",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url(${charterSelected?.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 1,
          borderRadius: 2,
        }}
      >
        <Box
          sx={{
            height: "28px",
            width: "110px",
            backgroundColor: "rgba(26, 26, 26, 1)",
            borderRadius: 2,
            margin: 1,
            color: "rgba(255, 255, 255, 1)",
            position: "absolute",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-evenly",
          }}
        >
          <Box
            className={
              charterSelected?.status === "Alive"
                ? styles.circleLive
                : charterSelected?.status === "Dead"
                ? styles.circleDead
                : ""
            }
          />
          {charterSelected?.status}
        </Box>
        <Card
          sx={{
            background: "#212121cc",
            color: "white",
            position: "absolute",
            bottom: 0,
            width: "100%",
            zIndex: 2,
          }}
        >
          <CardContent>
            <Grid container spacing={0} flexDirection={"column"}>
              <TextDetail
                name={charterSelected?.name || "No Name"}
                prop={charterSelected?.species || "No Status"}
                center={false}
              />

              <Grid
                mt={2}
                container
                spacing={2}
                justifyContent={"space-around"}
              >
                <TextDetail
                  name={"Origin"}
                  prop={charterSelected?.origin?.name || ""}
                />
                <TextDetail
                  name={"Location"}
                  prop={charterSelected?.location?.name || ""}
                />
                <TextDetail
                  name={"Gender"}
                  prop={charterSelected?.gender || "No Gender"}
                />
                <TextDetail
                  name={"Episodes"}
                  prop={charterSelected?.episode?.length.toString() || "0"}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
    </Grid>
  );
};

export default DetailCharter;
