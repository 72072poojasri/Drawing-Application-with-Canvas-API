import {
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";

const Canvas = forwardRef(
  ({ tool, color, brushSize }, ref) => {
    const canvasRef = useRef(null);
    const contextRef = useRef(null);

    const [isDrawing, setIsDrawing] =
      useState(false);

    const historyRef = useRef([]);

    const startPosRef = useRef(null);
    const snapshotRef = useRef(null);

    useEffect(() => {
      const canvas = canvasRef.current;

      canvas.width = 1100;
      canvas.height = 500;

      const context =
        canvas.getContext("2d");

      context.lineCap = "round";
      context.lineJoin = "round";

      contextRef.current = context;

      window.getCanvasDataURL = () =>
        canvas.toDataURL("image/png");

      saveHistory();
    }, []);

    useEffect(() => {
      if (!contextRef.current) return;

      contextRef.current.strokeStyle =
        color;

      contextRef.current.lineWidth =
        brushSize;
    }, [color, brushSize]);

    const saveHistory = () => {
      if (!canvasRef.current) return;

      historyRef.current.push(
        canvasRef.current.toDataURL()
      );
    };

    const getCanvas = () =>
      canvasRef.current;

    const undo = () => {
      if (
        historyRef.current.length <= 1
      )
        return;

      historyRef.current.pop();

      const previous =
        historyRef.current[
          historyRef.current.length - 1
        ];

      const img = new Image();

      img.src = previous;

      img.onload = () => {
        const canvas = canvasRef.current;

        contextRef.current.clearRect(
          0,
          0,
          canvas.width,
          canvas.height
        );

        contextRef.current.drawImage(
          img,
          0,
          0
        );
      };
    };

    const clearCanvas = () => {
      const canvas = canvasRef.current;

      contextRef.current.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      historyRef.current = [];

      saveHistory();
    };

    const saveToStorage = () => {
      const imageData =
        canvasRef.current.toDataURL(
          "image/png"
        );

      const drawings =
        JSON.parse(
          localStorage.getItem(
            "savedDrawings"
          )
        ) || [];

      drawings.push(imageData);

      localStorage.setItem(
        "savedDrawings",
        JSON.stringify(drawings)
      );
    };

    const loadDrawing = (
      imageData
    ) => {
      const img = new Image();

      img.src = imageData;

      img.onload = () => {
        const canvas = canvasRef.current;

        contextRef.current.clearRect(
          0,
          0,
          canvas.width,
          canvas.height
        );

        contextRef.current.drawImage(
          img,
          0,
          0
        );

        saveHistory();
      };
    };

    const exportPNG = () => {
      const canvas = canvasRef.current;

      const image =
        canvas.toDataURL("image/png");

      const link =
        document.createElement("a");

      link.download = "drawing.png";
      link.href = image;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };

    useImperativeHandle(ref, () => ({
      undo,
      clearCanvas,
      saveToStorage,
      loadDrawing,
      getCanvas,
      exportPNG,
    }));

    const getCoordinates = (
      event
    ) => {
      const rect =
        canvasRef.current.getBoundingClientRect();

      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    };

    const startDrawing = (
      event
    ) => {
      const { x, y } =
        getCoordinates(event);

      startPosRef.current = { x, y };

      snapshotRef.current =
        canvasRef.current.toDataURL();

      if (
        tool === "pen" ||
        tool === "eraser"
      ) {
        const context =
          contextRef.current;

        context.beginPath();
        context.moveTo(x, y);
      }

      setIsDrawing(true);
    };

    const draw = (event) => {
      if (!isDrawing) return;

      const { x, y } =
        getCoordinates(event);

      const context =
        contextRef.current;

      context.strokeStyle = color;
      context.lineWidth = brushSize;

      // Pen & Eraser
      if (
        tool === "pen" ||
        tool === "eraser"
      ) {
        if (tool === "eraser") {
          context.globalCompositeOperation =
            "destination-out";
        } else {
          context.globalCompositeOperation =
            "source-over";
        }

        context.lineTo(x, y);
        context.stroke();
        return;
      }

      // Line
      if (tool === "line") {
        const img = new Image();

        img.src = snapshotRef.current;

        img.onload = () => {
          context.clearRect(
            0,
            0,
            canvasRef.current.width,
            canvasRef.current.height
          );

          context.drawImage(img, 0, 0);

          context.beginPath();
          context.moveTo(
            startPosRef.current.x,
            startPosRef.current.y
          );

          context.lineTo(x, y);
          context.stroke();
        };

        return;
      }

      // Rectangle
      if (tool === "rectangle") {
        const img = new Image();

        img.src = snapshotRef.current;

        img.onload = () => {
          context.clearRect(
            0,
            0,
            canvasRef.current.width,
            canvasRef.current.height
          );

          context.drawImage(img, 0, 0);

          context.strokeRect(
            startPosRef.current.x,
            startPosRef.current.y,
            x -
              startPosRef.current.x,
            y -
              startPosRef.current.y
          );
        };
      }
    };

    const stopDrawing = () => {
      if (!isDrawing) return;

      setIsDrawing(false);

      saveHistory();
    };

    return (
      <canvas
        ref={canvasRef}
        data-testid="drawing-canvas"
        className="w-full h-[500px] bg-white border-2 border-slate-200 rounded-xl shadow-sm"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
      />
    );
  }
);

export default Canvas;