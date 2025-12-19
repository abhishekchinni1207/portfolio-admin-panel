import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../components/AdminLayout";

import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

/* ---------- DRAG ITEM ---------- */
function SortableSkill({ skill }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: skill.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="border p-3 rounded bg-white flex justify-between cursor-grab"
    >
      <span>{skill.name}</span>
      <span className="text-gray-400">☰</span>
    </div>
  );
}

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [name, setName] = useState("");
  const [level, setLevel] = useState("");

  const fetchSkills = async () => {
    const res = await api.get("/skills");
    setSkills(res.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchSkills();
  }, []);

  const addSkill = async (e) => {
    e.preventDefault();

    await api.post("/skills", {
      name,
      level,
    });

    setName("");
    setLevel("");
    fetchSkills();
  };

  const deleteSkill = async (id) => {
    await api.delete(`/skills/${id}`);
    fetchSkills();
  };

  /* ---------- DRAG END ---------- */
const handleDragEnd = async (event) => {
  const { active, over } = event;

  if (!over || active.id === over.id) return;

  const oldIndex = skills.findIndex((s) => s.id === active.id);
  const newIndex = skills.findIndex((s) => s.id === over.id);

  const newOrder = arrayMove(skills, oldIndex, newIndex);

  // Update UI immediately
  setSkills(newOrder);

  // Persist to DB
  const order = newOrder.map((item, index) => ({
    id: item.id,
    position: index,
  }));

  await api.put("/skills/reorder", { order });
};



  return (
    <AdminLayout title="Skills">
      {/* ADD FORM */}
      <form onSubmit={addSkill} className="flex gap-3 mb-6">
        <input
          className="border p-2"
          placeholder="Skill name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="border p-2"
          placeholder="Level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        />
        <button className="bg-black text-white px-4">
          Add
        </button>
      </form>

      {/* TABLE */}
      <table className="w-full border bg-white mb-8">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Level</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((s) => (
            <tr key={s.id}>
              <td className="border p-2">{s.name}</td>
              <td className="border p-2">{s.level}</td>
              <td className="border p-2">
                <button
                  onClick={() => deleteSkill(s.id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* DRAG & DROP */}
      <p className="text-sm text-gray-500 mb-2">
        Drag & drop to reorder skills
      </p>

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={skills.map((s) => s.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="grid gap-3 max-w-md">
            {skills.map((skill) => (
              <SortableSkill key={skill.id} skill={skill} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </AdminLayout>
  );
}
