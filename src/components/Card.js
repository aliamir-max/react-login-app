import React from "react";
import {
  Card as MuiCard,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
function Card({
  title,
  value,
  icon,
  color,
  bg,
  cardSx,
  iconBoxSx,
  contentSx,
}) {
  return (
    <MuiCard
    sx={{
      backgroundColor: "background.paper",
      ...cardSx,
    }}
  >
      <CardContent sx={contentSx}>
      <Box
  sx={{
    ...iconBoxSx,
    bgcolor: bg,
    color: color,
  }}
>
          {icon}
        </Box>
        <Box>
        <Typography variant="h5">
                      {value}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
        </Box>
      </CardContent>
    </MuiCard>
  );
}
export default Card;