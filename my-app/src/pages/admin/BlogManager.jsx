export default function BlogManager() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Blog Posts</h1>
      <div className="bg-white shadow rounded-lg p-6 border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-500">Create and edit articles for your readers.</p>
          <button className="bg-brand-accent text-brand-primary px-4 py-2 rounded-md font-medium hover:bg-yellow-500 transition-colors">
            New Post
          </button>
        </div>
      </div>
    </div>
  );
}
