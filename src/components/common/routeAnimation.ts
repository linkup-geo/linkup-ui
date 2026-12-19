import { keyframes } from "@mui/material";

/** Moves for the parts of `RouteDrawing`: the line draws, then the pin lands. */
export const draw = keyframes`
  0% { stroke-dashoffset: 1; }
  45%, 100% { stroke-dashoffset: 0; }
`;
export const drop = keyframes`
  0%, 38% { opacity: 0; transform: translateY(-8px); }
  52%, 100% { opacity: 1; transform: none; }
`;
