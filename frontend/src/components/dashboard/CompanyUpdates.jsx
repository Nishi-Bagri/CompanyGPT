function CompanyUpdates({ updates = [] }) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">

      <h2 className="text-xl font-bold mb-5">
        Company Announcements
      </h2>

      {updates.length === 0 ? (
        <p className="text-slate-500">
          No announcements available.
        </p>
      ) : (
        <div className="space-y-4">

          {updates.map((item) => (
            <div
              key={item.id}
              className="border-b pb-3"
            >
              📢 {item.title}
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default CompanyUpdates;