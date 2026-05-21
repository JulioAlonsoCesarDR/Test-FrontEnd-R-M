import { Character } from "@/app/page";
import { useCharacterContext } from "@/context/CharacterContext";
import { Button, Menu, MenuItem } from "@mui/material";
import { MouseEvent, useState } from "react";

const ListFav = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { favorites, setCharterSelected } = useCharacterContext();
  const open = Boolean(anchorEl);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const setCharter = (item: Character) => {
    setAnchorEl(null);
    setCharterSelected && setCharterSelected(item);
  };

  return (
    <>
      <Button
        onClick={handleClick}
        sx={{
          background: "rgba(91, 84, 84, 1)",
          borderRadius: "10px",
          color: "rgba(255, 255, 255, 1)",
          border: "none",
          width: "200px",
          height: "40px",
          "&:hover": {
            color: "rgba(118, 221, 0, 1)",
          },
        }}
      >
        FAVS
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        slotProps={{
          paper: {
            sx: {
              backgroundColor: 'background: "rgba(91, 84, 84, 1)"',
              color: "white",
              borderRadius: "8px 8px 0px 0px",
              mt: 1,
              width: "200px",
              boxShadow: "none",
              borderBottom: "none",
            },
          },
        }}
      >
        {favorites.map((item) => (
          <MenuItem
            sx={{
              background: "rgba(156, 156, 156, 1)",
              my: 1,
              "&:hover": {
                color: "rgba(118, 221, 0, 1)",
              },
            }}
            key={item.id}
            onClick={() => setCharter(item)}
          >
            {item.name}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default ListFav;
