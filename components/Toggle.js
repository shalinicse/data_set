// components/Toggle.js
import { Grid, List } from "lucide-react";

export default function Toggle({ view, setView }) {
  return (
    <div className="flex items-center border border-gray-300 rounded-full p-1 bg-white shadow-sm">
      <button
        onClick={() => setView("card")}
        className={`flex items-center justify-center w-8 h-8 rounded-full transition ${
          view === "card" ? "bg-green-100 text-green-700" : "text-gray-500 hover:bg-gray-100"
        }`}
      >
        <Grid className="w-4 h-4" />
      </button>
      <button
        onClick={() => setView("list")}
        className={`flex items-center justify-center w-8 h-8 rounded-full transition ${
          view === "list" ? "bg-green-100 text-green-700" : "text-gray-500 hover:bg-gray-100"
        }`}
      >
        <List className="w-4 h-4" />
      </button>
    </div>
  );
}
