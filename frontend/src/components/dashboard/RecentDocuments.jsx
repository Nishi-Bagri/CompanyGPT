function RecentDocuments({ documents = [] }) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">

      <h2 className="text-xl font-bold mb-5">
        Recently Uploaded Documents
      </h2>

      {documents.length === 0 ? (
        <p className="text-slate-500">
          No documents uploaded.
        </p>
      ) : (
        <div className="space-y-4">

          {documents.map((doc) => (
            <div
              key={doc.id}
              className="border-b pb-3"
            >
              📄 {doc.title}
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default RecentDocuments;