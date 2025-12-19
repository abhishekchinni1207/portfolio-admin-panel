import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../components/AdminLayout";
import EditorLayout from "../components/EditorLayout";
import LivePreview from "../components/LivePreview";
import { FRONTEND_URL } from "../config/preview";


export default function Blogs() {
  const [blogs, setBlogs] = useState([]);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [published, setPublished] = useState(false);
  const [image, setImage] = useState(null);




  const fetchBlogs = async () => {
    const res = await api.get("/blogs/admin");
    setBlogs(res.data);
  };

  const addBlog = async (e) => {
    e.preventDefault();
    try {
    let imageUrl = null;

    if (image) {
      imageUrl = await uploadImage();
    }


    await api.post("/blogs", {
      title,
      slug,
      content,
      published,
      cover_image: imageUrl,
    });

    setTitle("");
    setSlug("");
    setContent("");
    setPublished(false);
    setImage(null);

    fetchBlogs();
  }
    catch (err) {
    console.error("Add blog failed:", err);
    alert("Failed to add blog");
  }

  };

  const togglePublish = async (blog) => {
    await api.put(`/blogs/${blog.id}`, {
      published: !blog.published,
    });
    fetchBlogs();
  };

  const deleteBlog = async (id) => {
    await api.delete(`/blogs/${id}`);
    fetchBlogs();
  };
  const uploadImage = async () => {
  const formData = new FormData();
  formData.append("image", image);

  const res = await api.post("/upload/image", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data.url;
};


  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchBlogs();
  }, []);

const blogForm = (
  <form
    onSubmit={addBlog}
    className="grid grid-cols-1 gap-4"
  >
    <input
      className="border p-2"
      placeholder="Blog title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      required
    />

    <input
      className="border p-2"
      placeholder="Slug (e.g. my-first-blog)"
      value={slug}
      onChange={(e) => setSlug(e.target.value)}
      required
    />

    <textarea
      className="border p-2 min-h-[120px]"
      placeholder="Blog content"
      value={content}
      onChange={(e) => setContent(e.target.value)}
      required
    />

    <input
      type="file"
      accept="image/*"
      onChange={(e) => setImage(e.target.files[0])}
    />

    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={published}
        onChange={(e) => setPublished(e.target.checked)}
      />
      Publish immediately
    </label>

    <button className="bg-black text-white px-6 py-2 w-fit">
      Add Blog
    </button>
  </form>
);


const blogPreview = (
  <LivePreview
  url={slug ? `${FRONTEND_URL}/projects/${slug}` : null}
/>
);

const blogList = (
  <div className="overflow-x-auto">
    <table className="w-full border bg-white">
      <thead className="bg-gray-200">
        <tr>
          <th className="border p-2">Title</th>
          <th className="border p-2">Slug</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {blogs.map((b) => (
          <tr key={b.id}>
            <td className="border p-2">{b.title}</td>
            <td className="border p-2">{b.slug}</td>
            <td className="border p-2">
              {b.published ? "Published" : "Draft"}
            </td>
            <td className="border p-2 space-x-3">
              <button
                onClick={() => togglePublish(b)}
                className="text-blue-600"
              >
                {b.published ? "Unpublish" : "Publish"}
              </button>

              <button
                onClick={() => deleteBlog(b.id)}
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
);


return (
  <AdminLayout title="Blogs">
    <EditorLayout
      form={blogForm}
      preview={blogPreview}
      list={blogList}
    />
  </AdminLayout>
);

}
