import { useRef, useState } from "react";
import Canvas from "./components/Canvas";
import Toolbar from "./components/Toolbar";
import Gallery from "./components/Gallery";

function App() {
  const [tool, setTool] = useState("pen");
  const [color, setColor] =
    useState("#000000");
  const [brushSize, setBrushSize] =
    useState(5);

  const [refreshGallery, setRefreshGallery] =
    useState(false);

  const canvasRef = useRef(null);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">

        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-slate-800">
            Drawing Board
          </h1>

          <p className="text-slate-500 mt-2">
            Create, edit, save and export drawings
          </p>
        </div>

        <Toolbar
          tool={tool}
          setTool={setTool}
          color={color}
          setColor={setColor}
          brushSize={brushSize}
          setBrushSize={setBrushSize}
          canvasRef={canvasRef}
          setRefreshGallery={setRefreshGallery}
        />

        <div className="mt-6 bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
          <Canvas
            ref={canvasRef}
            tool={tool}
            color={color}
            brushSize={brushSize}
          />
        </div>

        <div className="mt-6">
          <Gallery
            canvasRef={canvasRef}
            refreshGallery={refreshGallery}
          />
        </div>

      </div>
    </div>
  );
}

export default App;