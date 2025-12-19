import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../components/AdminLayout";
import EditorLayout from "../components/EditorLayout";
import LivePreview from "../components/LivePreview";
import { FRONTEND_URL } from "../config/preview";

export default function About() {
  // ✅ STATE (ALL INSIDE COMPONENT)
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState(null);

  // ✅ FETCH ABOUT DATA
  const fetchAbout = async () => {
    const res = await api.get("/about");
    if (res.data) {
      setName(res.data.name || "");
      setDescription(res.data.description || "");
      setBio(res.data.bio || "");
    }
  };

  // ✅ IMAGE UPLOAD
  const uploadImage = async () => {
    const formData = new FormData();
    formData.append("image", image);

    const res = await api.post("/upload/image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data.url;
  };

  // ✅ SAVE ABOUT
  const saveAbout = async (e) => {
    e.preventDefault();

    let imageUrl = null;
    if (image) {
      imageUrl = await uploadImage();
    }

    await api.put("/about", {
      name,
      description,
      bio,
      image: imageUrl,
    });

    alert("About updated");
  };

  // ✅ INITIAL LOAD
  useEffect(() => {
    
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAbout();
  }, []);


  // ✅ FORM (LEFT)
  const aboutForm = (
    <form onSubmit={saveAbout} className="space-y-4">
      <input
        className="border p-2 w-full"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        className="border p-2 w-full"
        placeholder="Short description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <textarea
        className="border p-2 w-full min-h-[120px]"
        placeholder="Bio"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button className="bg-black text-white px-6 py-2">
        Save About
      </button>
    </form>
  );

  // ✅ PREVIEW (RIGHT)
  const aboutPreview = <LivePreview url={`${FRONTEND_URL}/#my-portfolio`} />;

  // ✅ LIST (BOTTOM)
  const aboutList = (
    <p className="text-gray-500">
      About page has only one record.
    </p>
  );

  // ✅ FINAL LAYOUT
  return (
    <AdminLayout title="About">
      <EditorLayout
        form={aboutForm}
        preview={aboutPreview}
        list={aboutList}
      />
    </AdminLayout>
  );
}
