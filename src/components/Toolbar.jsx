function Toolbar({
  tool,
  setTool,
  color,
  setColor,
  brushSize,
  setBrushSize,
  canvasRef,
  setRefreshGallery,
}) {
  const handleSave = () => {
    canvasRef.current?.saveToStorage();
    setRefreshGallery((prev) => !prev);
  };

  const buttonStyle = (active) =>
    `px-4 py-2 rounded-lg font-medium transition-all duration-200 border ${
      active
        ? "bg-slate-800 text-white border-slate-800"
        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
    }`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex flex-wrap gap-3 items-center">

      <button
        data-testid="tool-pen"
        onClick={() => setTool("pen")}
        className={buttonStyle(tool === "pen")}
      >
        Pen
      </button>

      <button
        data-testid="tool-eraser"
        onClick={() => setTool("eraser")}
        className={buttonStyle(tool === "eraser")}
      >
        Eraser
      </button>

      <button
        data-testid="tool-line"
        onClick={() => setTool("line")}
        className={buttonStyle(tool === "line")}
      >
        Line
      </button>

      <button
        data-testid="tool-rectangle"
        onClick={() => setTool("rectangle")}
        className={buttonStyle(tool === "rectangle")}
      >
        Rectangle
      </button>

      <div className="h-8 w-px bg-slate-300 mx-1"></div>

      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-slate-600">
          Color
        </span>

        <input
          type="color"
          value={color}
          onChange={(e) =>
            setColor(e.target.value)
          }
          data-testid="color-picker"
          className="w-12 h-10 rounded cursor-pointer border border-slate-300"
        />
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-slate-600">
          Size
        </span>

        <input
          type="range"
          min="1"
          max="30"
          value={brushSize}
          onChange={(e) =>
            setBrushSize(
              Number(e.target.value)
            )
          }
          data-testid="brush-size-slider"
          className="cursor-pointer"
        />
      </div>

      <div className="h-8 w-px bg-slate-300 mx-1"></div>

      <button
        data-testid="undo-button"
        onClick={() =>
          canvasRef.current?.undo()
        }
        className="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-800 transition"
      >
        Undo
      </button>

      <button
        data-testid="clear-canvas-button"
        onClick={() =>
          canvasRef.current?.clearCanvas()
        }
        className="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-800 transition"
      >
        Clear
      </button>

      <button
        data-testid="save-storage-button"
        onClick={handleSave}
        className="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-800 transition"
      >
        Save
      </button>

      <button
        data-testid="export-png-button"
        onClick={() =>
          canvasRef.current?.exportPNG()
        }
        className="px-4 py-2 rounded-lg bg-slate-900 text-white hover:bg-black transition"
      >
        Export PNG
      </button>
    </div>
  );
}

export default Toolbar;