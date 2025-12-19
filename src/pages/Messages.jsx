import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../components/AdminLayout";

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    const res = await api.get("/messages");
    setMessages(res.data);
    setLoading(false);
  };

  const deleteMessage = async (id) => {
    const confirm = window.confirm("Delete this message?");
    if (!confirm) return;

    await api.delete(`/messages/${id}`);
    fetchMessages();
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchMessages();
    
  }, []);

  return (
    <AdminLayout title="Messages">
      {loading ? (
        <p>Loading messages...</p>
      ) : messages.length === 0 ? (
        <p className="text-gray-500">No messages yet.</p>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="border rounded p-4 bg-white shadow-sm"
            >
              <div className="flex justify-between">
                <div>
                  <h3 className="font-semibold">
                    {msg.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {msg.email}
                  </p>
                </div>

                <button
                  onClick={() => deleteMessage(msg.id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </div>

              <p className="mt-3 text-gray-700">
                {msg.message}
              </p>

              <p className="mt-2 text-xs text-gray-500">
                {new Date(msg.created_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
