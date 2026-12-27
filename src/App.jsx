import { Plus } from "lucide-react";
import { Button, IconButton, InputBase } from "@mui/material";
import { useState } from "react";

export default function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [lastEdited, setLastEdited] = useState(new Date());
  const [task, setTask] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = [...task];
    newTask.push({ title, description });
    setTask(newTask);

    setTitle("");
    setDescription("");
  };
  const filteredTasks = task.filter(
    (element) =>
      element.title.toLowerCase().includes(search.toLowerCase()) ||
      element.description.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <form
      onSubmit={handleSubmit}
      className="h-screen flex bg-black text-neutral-200 scheme:dark"
    >
      {/* Sidebar */}
      <aside className="w-72 shrink-0 bg-neutral-950 border-r border-neutral-800 flex flex-col overflow-hidden">
        <div className="px-4 pt-5 pb-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-white">Notes</h1>
          <Button
            size="small"
            disableElevation
            variant="contained"
            sx={{
              textTransform: "none",
              borderRadius: "6px",
              bgcolor: "#f59e0b",
              color: "#000",
              fontWeight: 600,
              "&:hover": { bgcolor: "#fbbf24" },
            }}
            type="submit"
            onClick={() => {
              setLastEdited(new Date());
            }}
          >
            <div className="flex items-center gap-1">
              <Plus size={18} />
              <span>Add Note</span>
            </div>
          </Button>
        </div>

        <div className="px-4 pb-3">
          <InputBase
            fullWidth
            placeholder="Search"
            className="bg-neutral-900 text-white rounded-md px-3 py-1 text-sm"
            onChange={(e) => {
              setSearch(e.target.value);
            }}
          />
        </div>

        <div className="flex-1 items-start overflow-y-auto">
          {task.length === 0 ? (
            <div className="flex items-center justify-center h-full text-neutral-500 text-sm">
              No items
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="flex items-center justify-center h-full text-neutral-500 text-sm">
              No matching notes
            </div>
          ) : (
            filteredTasks.map((element, idx) => (
              <div
                key={idx}
                className={`group px-4 py-3 cursor-pointer border-b border-neutral-800 ${
                  element.selected ? "bg-amber-500/15" : "hover:bg-neutral-900"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-md truncate text-white">
                    {element.title}
                  </h3>

                  <IconButton
                    size="small"
                    className="opacity-0 group-hover:opacity-100"
                    aria-label="delete note"
                    onClick={() => {
                      setTask((prevTask) =>
                        prevTask.filter((_, index) => index !== idx),
                      );
                      setLastEdited(new Date());
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="#a3a3a3"
                    >
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM8 9h8v10H8zm7.5-5-1-1h-5l-1 1H5v2h14V4z" />
                    </svg>
                  </IconButton>
                </div>
                <div>
                  <h5 className="text-xs truncate text-white">
                    {element.description}
                  </h5>
                </div>
                <p className="text-xs text-neutral-500 truncate mt-0.5">
                  <span className="text-neutral-300">{element.date}</span>
                  &nbsp;&nbsp;
                  {element.preview}
                </p>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Editor */}
      <main className="flex-1 flex flex-col bg-black">
        <div className="h-12 shrink-0 px-6 flex items-center justify-between border-b border-neutral-800">
          <span className="text-xs text-neutral-500">
            Edited today at{" "}
            {lastEdited.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
          <Button
            size="small"
            color="inherit"
            sx={{ textTransform: "none", color: "#a3a3a3" }}
            onClick={() => {
              setTask([]);
              setLastEdited(new Date());
            }}
          >
            Delete
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto px-8 py-10 flex flex-col gap-4">
            <InputBase
              fullWidth
              name={title}
              value={title}
              placeholder="Title"
              className="text-3xl font-bold text-white"
              onChange={(e) => {
                setTitle(e.target.value);
                setLastEdited(new Date());
              }}
            />
            <InputBase
              fullWidth
              multiline
              minRows={20}
              placeholder="Start typing..."
              className="text-base leading-7 items-start text-neutral-300"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setLastEdited(new Date());
              }}
            />
          </div>
        </div>
      </main>
    </form>
  );
}
