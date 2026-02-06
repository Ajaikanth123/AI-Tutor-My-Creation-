"use client";

import { useEffect, useState } from "react";

type Theme = "green" | "red" | "blue" | "purple";

export const ThemeSwitcher = () => {
  const [currentTheme, setCurrentTheme] = useState<Theme>("green");

  useEffect(() => {
    const savedTheme = localStorage.getItem("app-theme") as Theme;
    if (savedTheme) {
      setCurrentTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      document.documentElement.setAttribute("data-theme", "green");
    }
  }, []);

  const changeTheme = (theme: Theme) => {
    setCurrentTheme(theme);
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("app-theme", theme);
  };

  return (
    <div className="fixed right-4 top-4 z-50 flex gap-2 rounded-xl bg-white p-2 shadow-lg">
      <button
        onClick={() => changeTheme("green")}
        className={`h-10 w-10 rounded-lg bg-green-500 transition-all duration-200 hover:scale-110 ${
          currentTheme === "green" ? "ring-4 ring-green-300" : ""
        }`}
        aria-label="Green theme"
      />
      <button
        onClick={() => changeTheme("red")}
        className={`h-10 w-10 rounded-lg bg-red-500 transition-all duration-200 hover:scale-110 ${
          currentTheme === "red" ? "ring-4 ring-red-300" : ""
        }`}
        aria-label="Red theme"
      />
      <button
        onClick={() => changeTheme("blue")}
        className={`h-10 w-10 rounded-lg bg-blue-500 transition-all duration-200 hover:scale-110 ${
          currentTheme === "blue" ? "ring-4 ring-blue-300" : ""
        }`}
        aria-label="Blue theme"
      />
      <button
        onClick={() => changeTheme("purple")}
        className={`h-10 w-10 rounded-lg bg-purple-500 transition-all duration-200 hover:scale-110 ${
          currentTheme === "purple" ? "ring-4 ring-purple-300" : ""
        }`}
        aria-label="Purple theme"
      />
    </div>
  );
};
