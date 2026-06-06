import { useEffect, useState } from "react";

function Gallery({
  canvasRef,
  refreshGallery,
}) {
  const [drawings, setDrawings] =
    useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem(
          "savedDrawings"
        )
      ) || [];

    setDrawings(saved);
  }, [refreshGallery]);

  return (
    <div
      data-testid="gallery-container"
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
    >
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Saved Drawings
      </h2>

      <div className="flex flex-wrap gap-4">
        {drawings.map(
          (drawing, index) => (
            <img
              key={index}
              src={drawing}
              alt={`Drawing ${index}`}
              data-testid={`gallery-item-${index}`}
              className="
                w-32
                h-32
                border
                border-slate-200
                rounded-lg
                cursor-pointer
                object-cover
                hover:scale-105
                hover:shadow-md
                transition
              "
              onClick={() =>
                canvasRef.current?.loadDrawing(
                  drawing
                )
              }
            />
          )
        )}
      </div>

      {drawings.length === 0 && (
        <p className="text-slate-400">
          No drawings saved yet.
        </p>
      )}
    </div>
  );
}

export default Gallery;