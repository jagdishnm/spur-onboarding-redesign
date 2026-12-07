import { createContext } from "react";

/** In its own module so live reloads of spur.tsx never split the context in two. */
export const Annotate = createContext(false);
