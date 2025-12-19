import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../components/AdminLayout";

export default function Experience() {
  const [items, setItems] = useState([]);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const fetchExperience = async () => {
    const res = await api.get("/experience");
    setItems(res.data);
  };

  const addExperience = async (e) => {
    e.preventDefault();

    await api.post("/experience", {
      company,
      role,
      description,
      start_date: startDate,
      end_date: endDate || null,
    });

    setCompany("");
    setRole("");
    setDescription("");
    setStartDate("");
    setEndDate("");

    fetchExperience();
  };

  const deleteExperience = async (id) => {
    await api.delete(`/experience/${id}`);
    fetchExperience();
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchExperience();
  }, []);

  return (
    <AdminLayout title="Experience">
      {/* Add Experience Form */}
      <form
        onSubmit={addExperience}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
      >
        <input
          className="border p-2"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />

        <input
          className="border p-2"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        />

        <input
          type="date"
          className="border p-2"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
        />

        <input
          type="date"
          className="border p-2"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />

        <textarea
          className="border p-2 md:col-span-2"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="bg-black text-white px-6 py-2 md:col-span-2 w-fit">
          Add Experience
        </button>
      </form>

      {/* Experience Table */}
      <div className="overflow-x-auto">
        <table className="w-full border bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Company</th>
              <th className="border p-2">Role</th>
              <th className="border p-2">Duration</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((e) => (
              <tr key={e.id}>
                <td className="border p-2">{e.company}</td>
                <td className="border p-2">{e.role}</td>
                <td className="border p-2">
                  {e.start_date} – {e.end_date || "Present"}
                </td>
                <td className="border p-2">
                  <button
                    onClick={() => deleteExperience(e.id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
