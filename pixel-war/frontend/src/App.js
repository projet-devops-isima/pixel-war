import { useEffect, useState } from "react";

const GRID_SIZE = 50;

function App() {
  const [grid, setGrid] = useState([]);

  const fetchGrid = async () => {
    const res = await fetch("http://localhost:8000/grid");
    const data = await res.json();
    setGrid(data.grid);
  };

  const updatePixel = async (x, y) => {
    await fetch("http://localhost:8000/pixel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ x, y, color: 1 })
    });
  };

  useEffect(() => {
    fetchGrid();
    const interval = setInterval(fetchGrid, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${GRID_SIZE}, 10px)` }}>
      {grid.flatMap((row, y) =>
        row.map((color, x) => (
          <div
            key={`${x}-${y}`}
            onClick={() => updatePixel(x, y)}
            style={{
              width: 10,
              height: 10,
              backgroundColor: color === 0 ? "white" : "red",
              border: "1px solid #ddd"
            }}
          />
        ))
      )}
    </div>
  );
}

export default App;
