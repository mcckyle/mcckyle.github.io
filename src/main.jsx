//Filename: main.jsx
//Author: Kyle McColgan
//Date: 1 December 2026
//Description: This file contains the main component for the personal React project.

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

import "./index.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/animations.css";
import "./styles/utilities.css";

//Available Monthly Themes. */
const themes = import.meta.glob("./themes/*.css");
async function bootstrap()
{
  const month = new Date().getMonth(); //0 = January, 11 = December, etc.
  const themePath = `./themes/${month}.css`;
  const loadTheme = themes[themePath];

  //Load the current month's theme before rendering...
  if (loadTheme)
  {
    await loadTheme();
  }

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

bootstrap();


