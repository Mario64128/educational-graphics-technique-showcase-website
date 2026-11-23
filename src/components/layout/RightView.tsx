import { JSX } from "react";
import { Box, Typography } from "@mui/material";
import OptionsSpace from "./OptionsSpace";
import ToolBox from "./ToolBox";

function RightView(): JSX.Element {
  return (
    <Box id="right-view">
      <InfoBox title={"Tool"} />
      <OptionsSpace />
      <ToolBox />
    </Box>
  );
}

function InfoBox({ title }): JSX.Element {
  return (
    <Box
      className="info-box"
      sx={{ border: "4.5px solid", textAlign: "center" }}
    >
      <Typography variant="h4" sx={{ fontWeight: "bold", fontFamily: "arial" }}>
        {title ?? "Tool"} Info
      </Typography>
      <p> Line 1: 200, Line 2: 300</p>
      <p> Line 3: 400, Line 4: 500</p>
    </Box>
  );
}

export default RightView;
