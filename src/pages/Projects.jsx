import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../components/AdminLayout";
import EditorLayout from "../components/EditorLayout";
import LivePreview from "../components/LivePreview";
import { FRONTEND_URL } from "../config/preview";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  const [title, setTitle] = useState("");
  const [slug] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [image, setImage] = useState(null);

  // ---------------- FETCH PROJECTS ----------------
  const fetchProjects = async () => {
    const res = await api.get("/projects");
    setProjects(res.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProjects();
  }, []);

  // ---------------- IMAGE UPLOAD ----------------
  const uploadImage = async () => {
    const formData = new FormData();
    formData.append("image", image);

    const res = await api.post("/upload/image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data.url;
  };

  // ---------------- ADD PROJECT ----------------
  const addProject = async (e) => {
    e.preventDefault();

    let imageUrl = null;
    if (image) imageUrl = await uploadImage();

    await api.post("/projects", {
      title,
      description,
      tech_stack: techStack,
      github_url: githubUrl,
      live_url: liveUrl,
      image: imageUrl,
    });

    // reset form
    setTitle("");
    setDescription("");
    setTechStack("");
    setGithubUrl("");
    setLiveUrl("");
    setImage(null);

    fetchProjects();
  };

  // ---------------- DELETE PROJECT ----------------
  const deleteProject = async (id) => {
    await api.delete(`/projects/${id}`);
    fetchProjects();
  };

  // ---------------- FORM ----------------
  const projectForm = (
    <form onSubmit={addProject} className="grid gap-4">
      <input
        className="border p-2"
        placeholder="Project title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />


      <textarea
        className="border p-2 min-h-[120px]"
        placeholder="Project description (2–3 lines)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        className="border p-2"
        placeholder="Tech Stack (React, Node, Supabase)"
        value={techStack}
        onChange={(e) => setTechStack(e.target.value)}
      />

      <input
        className="border p-2"
        placeholder="GitHub Repository URL"
        value={githubUrl}
        onChange={(e) => setGithubUrl(e.target.value)}
      />

      <input
        className="border p-2"
        placeholder="Live Project URL (optional)"
        value={liveUrl}
        onChange={(e) => setLiveUrl(e.target.value)}
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button className="bg-black text-white px-6 py-2 w-fit">
        Add Project
      </button>
    </form>
  );

  // ---------------- PREVIEW ----------------
  const projectPreview = (
    <LivePreview
      url={slug ? `${FRONTEND_URL}/projects/${slug}` : null}
    />
  );

  // ---------------- LIST ----------------
  const projectList = (
    <div className="grid gap-4">
      {projects.map((p) => (
        <div key={p.id} className="border p-3 rounded bg-white">
          <h3 className="font-semibold">{p.title}</h3>
          <p className="text-sm text-gray-500">{p.slug}</p>

          <button
            onClick={() => deleteProject(p.id)}
            className="text-red-600 text-sm mt-2"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <AdminLayout title="Projects">
      <EditorLayout
        form={projectForm}
        preview={projectPreview}
        list={projectList}
      />
    </AdminLayout>
  );
}
