import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../components/AdminLayout";

export default function Services() {
  const [services, setServices] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("");

  const fetchServices = async () => {
    const res = await api.get("/services");
    setServices(res.data);
  };

  const addService = async (e) => {
    e.preventDefault();

    await api.post("/services", {
      title,
      description,
      icon,
    });

    setTitle("");
    setDescription("");
    setIcon("");

    fetchServices();
  };

  const deleteService = async (id) => {
    await api.delete(`/services/${id}`);
    fetchServices();
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchServices();
  }, []);

  return (
    <AdminLayout title="Services">
      {/* Add Service Form */}
      <form
        onSubmit={addService}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
      >
        <input
          className="border p-2"
          placeholder="Service title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          className="border p-2"
          placeholder="Icon (e.g. code, design)"
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
        />

        <textarea
          className="border p-2 md:col-span-2"
          placeholder="Service description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="bg-black text-white px-6 py-2 md:col-span-2 w-fit">
          Add Service
        </button>
      </form>

      {/* Services Table */}
      <div className="overflow-x-auto">
        <table className="w-full border bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Title</th>
              <th className="border p-2">Icon</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.id}>
                <td className="border p-2">{s.title}</td>
                <td className="border p-2">{s.icon}</td>
                <td className="border p-2">
                  <button
                    onClick={() => deleteService(s.id)}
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
