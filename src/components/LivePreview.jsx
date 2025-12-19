export default function LivePreview({ url }) {
  if (!url) {
    return (
      <div className="text-gray-400 text-sm flex items-center justify-center h-full">
        Preview will appear here
      </div>
    );
  }

  return (
    <iframe
      src={url}
      className="w-full h-full border rounded"
    />
  );
}
