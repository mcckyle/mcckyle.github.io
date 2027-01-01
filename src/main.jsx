//Filename: main.jsx
//Author: Kyle McColgan
//Date: 31 December 2026
//Description: This file contains the main component for the personal React project.

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/animations.css";
import "./styles/utilities.css";

import App from "./App.jsx";

//Available Monthly Themes. */
const themes = import.meta.glob("./themes/*.css");
async function bootstrap()
{
  const rootElement = document.getElementById("root");
  if (!rootElement)
  {
    throw new Error("Application root element was not found!");
  }

  //0 = January, 11 = December.
  const month = new Date().getMonth();
  const themePath = `./themes/${month}.css`;
  const loadTheme = themes[themePath];

  //Load the current month's theme before rendering...
  if (loadTheme)
  {
    await loadTheme();
  }

  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

bootstrap();


