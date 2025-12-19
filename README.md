---

# 🛠️ Portfolio CMS Admin Panel

A **custom-built admin dashboard** for managing portfolio content through a bespoke CMS backend.
This admin panel allows authenticated users to create, update, delete, reorder, and preview portfolio content in real time.

---

## 🚀 Tech Stack

* **React (Vite)**
* **Tailwind CSS**
* **Axios**
* **JWT Authentication**
* **Framer Motion**
* **dnd-kit** (Drag & Drop)
* **Vercel** (Deployment)

---

## 🏗️ Features

* 🔐 Secure admin login (JWT-based)
* 📝 Full CRUD for all portfolio sections
* 🖼️ Image uploads (via backend + Supabase storage)
* 🔄 Drag & drop reordering (Skills)
* 👁️ Live preview of frontend pages
* 🌙 Dark mode
* ⚡ Smooth animations
* 📱 Responsive design

---

## 📂 Project Structure

```
portfolio-admin-panel/
│
├── src/
│   ├── components/
│   │   ├── AdminLayout.jsx
│   │   ├── EditorLayout.jsx
│   │   ├── LivePreview.jsx
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Blogs.jsx
│   │   ├── Experience.jsx
│   │   ├── Services.jsx
│   │   └── Testimonials.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── config/
│   │   └── preview.js
│   │
│   ├── context/
│   │   └── useTheme.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── vercel.json
├── package.json
└── README.md
```

---

## 🔐 Authentication

* Uses **custom backend authentication**
* Login returns a JWT token
* Token is stored in `localStorage`
* Token is attached to all admin API requests

```js
Authorization: Bearer <JWT>
```

---

## 🔁 Drag & Drop Ordering

* Skills can be reordered using drag & drop
* Order is persisted in the database
* Frontend reflects the same order automatically

---

## 🖼️ Image Upload Flow

1. Select image from local machine
2. Image is sent to backend
3. Backend uploads image to Supabase Storage
4. Public image URL is saved in database
5. Image appears instantly in frontend

---

## 👁️ Live Preview System

* Each admin page shows a **real-time preview**
* Preview loads the deployed frontend inside an iframe
* Preview URL is environment-based

```js
export const FRONTEND_URL =
  import.meta.env.VITE_FRONTEND_URL || "http://localhost:3000";
```

---

## ⚙️ Environment Variables

The admin panel does **not require a local `.env` file**.

For production (Vercel):

| Variable            | Value                                                                |
| ------------------- | -------------------------------------------------------------------- |
| `VITE_FRONTEND_URL` | [https://your-frontend.vercel.app](https://your-frontend.vercel.app) |

Add this in:

```
Vercel → Project Settings → Environment Variables
```

---

## ▶️ Run Locally

```bash
npm install
npm run dev
```

Admin panel runs at:

```
http://localhost:5173
```

---

## 🌍 Deployment

* **Platform**: Vercel
* SPA routing handled using `vercel.json`
* Automatic redeploys on GitHub push

### `vercel.json`

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## 🔗 Backend Integration

Admin panel connects to the backend via:

```js
https://your-backend.onrender.com
```

Configured in:

```
src/services/api.js
```

---

## ✅ Production Checklist

✔ Backend deployed
✔ CORS configured
✔ Live preview working
✔ Images uploading
✔ Drag & drop persisted
✔ Dark mode working

---

## 📜 License

This project is built for **learning, portfolio, and personal use**.
Feel free to customize and extend it.

---

## 🙌 Acknowledgements

Built as part of a **full-stack custom CMS portfolio project**, without using any third-party CMS platforms.

---


