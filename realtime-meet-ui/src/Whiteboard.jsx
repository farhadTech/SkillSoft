import {useEffect, useRef, useState} from "react";
import {fabric} from "fabric";

export default function Whiteboard () {

  const canvasRef = useRef(null);
  const fabricRef = useRef(null);

  const [selectedColor, setSelectedColor] = useState("#ffffff");
  const [brushSize, setBrushSize] = useState(4);
  const [activeTool, setActiveTool] = useState("draw");

  useEffect(() => {

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: window.innerWidth - 380,
      height: window.innerHeight - 180,
      backgroundColor: "#0B1023",
      selection: true,
    });

    fabricRef.current = canvas;

    // DEFAULT DRAW MODE
    canvas.isDrawingMode = true;

    canvas.freeDrawingBrush.width = brushSize;
    canvas.freeDrawingBrush.color = selectedColor;

    // RESPONSIVE CANVAS
    const handleResize = () => {

      canvas.setWidth(window.innerWidth - 380);
      canvas.setHeight(window.innerHeight - 180);

      canvas.renderAll();

    };

    window.addEventListener("resize", handleResize);

    return () => {

      canvas.dispose();

      window.removeEventListener("resize", handleResize);

    };

  }, []);

  // UPDATE BRUSH
  useEffect(() => {

    const canvas = fabricRef.current;

    if (!canvas) return;

    canvas.freeDrawingBrush.width = brushSize;
    canvas.freeDrawingBrush.color = selectedColor;

  }, [brushSize, selectedColor]);

  // =========================
  // TOOLS
  // =========================

  const enableDraw = () => {

    const canvas = fabricRef.current;

    canvas.isDrawingMode = true;

    canvas.freeDrawingBrush.color = selectedColor;
    canvas.freeDrawingBrush.width = brushSize;

    setActiveTool("draw");

  };

  const enableEraser = () => {

    const canvas = fabricRef.current;

    canvas.isDrawingMode = true;

    canvas.freeDrawingBrush.color = "#0B1023";
    canvas.freeDrawingBrush.width = 25;

    setActiveTool("eraser");

  };

  const enableSelect = () => {

    const canvas = fabricRef.current;

    canvas.isDrawingMode = false;

    setActiveTool("select");

  };

  // =========================
  // SHAPES
  // =========================

  const addRectangle = () => {

    const canvas = fabricRef.current;

    const rect = new fabric.Rect({
      left: 100,
      top: 100,
      fill: "transparent",
      stroke: selectedColor,
      strokeWidth: 3,
      width: 180,
      height: 120,
      rx: 18,
      ry: 18,
    });

    canvas.add(rect);

  };

  const addCircle = () => {

    const canvas = fabricRef.current;

    const circle = new fabric.Circle({
      left: 150,
      top: 150,
      radius: 60,
      fill: "transparent",
      stroke: selectedColor,
      strokeWidth: 3,
    });

    canvas.add(circle);

  };

  const addTriangle = () => {

    const canvas = fabricRef.current;

    const triangle = new fabric.Triangle({
      left: 200,
      top: 200,
      width: 120,
      height: 120,
      fill: "transparent",
      stroke: selectedColor,
      strokeWidth: 3,
    });

    canvas.add(triangle);

  };

  const addLine = () => {

    const canvas = fabricRef.current;

    const line = new fabric.Line(
      [50, 100, 250, 100],
      {
        stroke: selectedColor,
        strokeWidth: 4,
      }
    );

    canvas.add(line);

  };

  // =========================
  // TEXT
  // =========================

  const addText = () => {

    const canvas = fabricRef.current;

    const text = new fabric.IText("Double click to edit", {
      left: 120,
      top: 120,
      fill: selectedColor,
      fontSize: 30,
      fontWeight: "600",
    });

    canvas.add(text);

  };

  // =========================
  // STICKY NOTES
  // =========================

  const addStickyNote = () => {

    const canvas = fabricRef.current;

    const note = new fabric.Group([

      new fabric.Rect({
        width: 220,
        height: 180,
        fill: "#FDE68A",
        rx: 18,
        ry: 18,
        shadow: "0 8px 20px rgba(0,0,0,0.25)",
      }),

      new fabric.IText("Write ideas here...", {
        left: 15,
        top: 20,
        fontSize: 22,
        fill: "#000",
        width: 180,
      }),

    ], {
      left: 200,
      top: 200,
    });

    canvas.add(note);

  };

  // =========================
  // IMAGE
  // =========================

  const uploadImage = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (f) => {

      fabric.Image.fromURL(f.target.result, (img) => {

        img.scaleToWidth(250);

        fabricRef.current.add(img);

      });

    };

    reader.readAsDataURL(file);

  };

  // =========================
  // DELETE
  // =========================

  const deleteSelected = () => {

    const canvas = fabricRef.current;

    const activeObjects = canvas.getActiveObjects();

    if (activeObjects.length) {

      activeObjects.forEach((obj) => canvas.remove(obj));

      canvas.discardActiveObject();

      canvas.renderAll();

    }

  };

  // =========================
  // CLEAR
  // =========================

  const clearCanvas = () => {

    const canvas = fabricRef.current;

    canvas.clear();

    canvas.backgroundColor = "#0B1023";

    canvas.renderAll();

  };

  // =========================
  // EXPORT
  // =========================

  const exportBoard = () => {

    const canvas = fabricRef.current;

    const dataURL = canvas.toDataURL({
      format: "png",
      quality: 1,
    });

    const link = document.createElement("a");

    link.href = dataURL;

    link.download = "whiteboard.png";

    link.click();

  };

  // =========================
  // COLORS
  // =========================

  const colors = [
    "#ffffff",
    "#ef4444",
    "#3b82f6",
    "#22c55e",
    "#facc15",
    "#ec4899",
    "#a855f7",
    "#f97316",
  ];

  return (

    <div className="h-full flex flex-col gap-5 text-white">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>

          <h1 className="text-4xl font-bold">
            Interactive Whiteboard
          </h1>

          <p className="text-gray-400 mt-2 text-lg">
            Draw, brainstorm, add notes, shapes and collaborate visually.
          </p>

        </div>

        <div className="flex gap-3 flex-wrap">

          <button
            onClick={exportBoard}
            className="px-6 py-3 rounded-2xl bg-green-600 hover:bg-green-700 transition-all"
          >
            Export PNG
          </button>

          <button
            onClick={clearCanvas}
            className="px-6 py-3 rounded-2xl bg-red-500 hover:bg-red-600 transition-all"
          >
            Clear Board
          </button>

        </div>

      </div>

      {/* TOOLBAR */}
      <div className="bg-[#0B1023] border border-white/10 rounded-3xl p-5 flex flex-wrap gap-4 items-center">

        {/* TOOLS */}
        <button
          onClick={enableDraw}
          className={`px-5 py-3 rounded-2xl transition-all ${activeTool === "draw"
              ? "bg-blue-600"
              : "bg-white/10 hover:bg-white/20"
            }`}
        >
          ✏️ Draw
        </button>

        <button
          onClick={enableEraser}
          className={`px-5 py-3 rounded-2xl transition-all ${activeTool === "eraser"
              ? "bg-red-500"
              : "bg-white/10 hover:bg-white/20"
            }`}
        >
          🧽 Eraser
        </button>

        <button
          onClick={enableSelect}
          className={`px-5 py-3 rounded-2xl transition-all ${activeTool === "select"
              ? "bg-purple-600"
              : "bg-white/10 hover:bg-white/20"
            }`}
        >
          👆 Select
        </button>

        {/* SHAPES */}
        <button
          onClick={addRectangle}
          className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20"
        >
          ⬜ Rectangle
        </button>

        <button
          onClick={addCircle}
          className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20"
        >
          ⭕ Circle
        </button>

        <button
          onClick={addTriangle}
          className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20"
        >
          🔺 Triangle
        </button>

        <button
          onClick={addLine}
          className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20"
        >
          ➖ Line
        </button>

        {/* TEXT */}
        <button
          onClick={addText}
          className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20"
        >
          📝 Text
        </button>

        {/* STICKY NOTE */}
        <button
          onClick={addStickyNote}
          className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20"
        >
          📌 Sticky Note
        </button>

        {/* DELETE */}
        <button
          onClick={deleteSelected}
          className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20"
        >
          🗑️ Delete
        </button>

        {/* IMAGE */}
        <label className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 cursor-pointer">

          🖼️ Upload

          <input
            type="file"
            accept="image/*"
            onChange={uploadImage}
            hidden
          />

        </label>

        {/* BRUSH SIZE */}
        <div className="flex items-center gap-3 ml-3">

          <span className="text-sm text-gray-400">
            Brush
          </span>

          <input
            type="range"
            min="1"
            max="40"
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
            className="cursor-pointer"
          />

        </div>

        {/* COLORS */}
        <div className="flex items-center gap-3 ml-4">

          {colors.map((color) => (

            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`
                w-10 h-10 rounded-full border-4 transition-all
                ${selectedColor === color
                  ? "border-white scale-110"
                  : "border-transparent"
                }
              `}
              style={{backgroundColor: color}}
            />

          ))}

        </div>

      </div>

      {/* CANVAS */}
      <div className="flex-1 rounded-[2rem] overflow-hidden border border-white/10 bg-[#0B1023] shadow-2xl">

        <canvas ref={canvasRef} />

      </div>

    </div>

  );

}
