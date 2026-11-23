import { React, JSX, useState } from "react";
import { ResizableBox } from "react-resizable";
import { Box, Stack } from "@mui/material";
import type { Size } from "../../App.tsx";
import BottomSection from "./BottomSection.tsx";
import Renderer from "../Renderer.tsx";

function RenderView(): JSX.Element {
  const baseW: number = 1168;
  const baseH: number = 657;
  const maxSize: Size = { width: baseW, height: baseH };
  const [size, setSize] = useState<Size>(maxSize);

  return (
    <ResizableBox
      style={{ backgroundColor: "gold", borderColor: "red" }}
      width={size.width}
      height={size.height}
      resizeHandles={["n", "s", "e", "se"]}
      maxConstraints={[maxSize.width, maxSize.height]}
      minConstraints={[maxSize.width / 1.5, maxSize.height / 1.5]}
      lockAspectRatio={false}

      onResize={(e, data) => {
        setSize(data.size);
      }}
    >
      <Renderer size={size} />
    </ResizableBox>
  );
}

export default RenderView;
