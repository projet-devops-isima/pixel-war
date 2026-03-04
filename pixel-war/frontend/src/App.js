import { useEffect, useState } from "react";
import "./App.css";

const COLORS = [
  "#FF0000",
  "#00FF00",
  "#0000FF",
  "#FFFF00",
  "#FF00FF",
  "#00FFFF",
  "#000000",
  "#FFFFFF"
];

const GRID_SIZE = 50;

function App() {
  const [grid, setGrid] = useState([]);
  const [selectedColor, setSelectedColor] = useState("#FF0000");

  const fetchGrid = async () => {
    const res = await fetch("http://localhost:8000/grid");
    const data = await res.json();
    setGrid(data.grid);
  };

  const updatePixel = async (x, y) => {
    const colorIndex = COLORS.indexOf(selectedColor);

    await fetch("http://localhost:8000/pixel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        x,
        y,
        color: colorIndex + 1
      })
    });
  };

  useEffect(() => {
    fetchGrid();
    const interval = setInterval(fetchGrid, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">

      {/* Palette */}
      <div className="color-palette">
        {COLORS.map((color) => (
          <div
            key={color}
            onClick={() => setSelectedColor(color)}
            className={`color-swatch ${selectedColor === color ? "color-selected" : ""}`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      {/* Grille */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, var(--pixel-size))`
        }}
      >
        {grid.flatMap((row, y) =>
          row.map((color, x) => (
            <div
              key={`${x}-${y}`}
              onClick={() => updatePixel(x, y)}
              className="pixel"
              style={{
                backgroundColor: color === 0 ? "white" : COLORS[color - 1]
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;