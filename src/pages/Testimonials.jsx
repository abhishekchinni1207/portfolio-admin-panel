import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../components/AdminLayout";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");


  const fetchTestimonials = async () => {
    const res = await api.get("/testimonials");
    setTestimonials(res.data);
  };

  const addTestimonial = async (e) => {
    e.preventDefault();

    await api.post("/testimonials", {
      name,
      role,
      message,
    });

    setName("");
    setRole("");
    setMessage("");
 

    fetchTestimonials();
  };

  const deleteTestimonial = async (id) => {
    await api.delete(`/testimonials/${id}`);
    fetchTestimonials();
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTestimonials();

  }, []);

  return (
    <AdminLayout title="Testimonials">
      {/* Add Testimonial Form */}
      <form
        onSubmit={addTestimonial}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
      >
        <input
          className="border p-2"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="border p-2"
          placeholder="Role / Company"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />



        <textarea
          className="border p-2 md:col-span-2"
          placeholder="Testimonial message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button className="bg-black text-white px-6 py-2 md:col-span-2 w-fit">
          Add Testimonial
        </button>
      </form>

      {/* Testimonials Table */}
      <div className="overflow-x-auto">
        <table className="w-full border bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Role</th>
              <th className="border p-2">Message</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {testimonials.map((t) => (
              <tr key={t.id}>
                <td className="border p-2">{t.name}</td>
                <td className="border p-2">{t.role}</td>
                <td className="border p-2">{t.message}</td>
                <td className="border p-2">
                  <button
                    onClick={() => deleteTestimonial(t.id)}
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
