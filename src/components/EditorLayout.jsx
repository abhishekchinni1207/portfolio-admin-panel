export default function EditorLayout({
  form,
  preview,
  list,
}) {
  return (
    <div className="space-y-8">
      {/* Top Section: Form + Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Form */}
        <div className="bg-white p-4 rounded border">
          {form}
        </div>

        {/* Right: Preview */}
        <div className="bg-gray-50 p-4 rounded border">
          {preview}
        </div>
      </div>

      {/* Bottom Section: List */}
      <div className="bg-white p-4 rounded border">
        {list}
      </div>
    </div>
  );
}
