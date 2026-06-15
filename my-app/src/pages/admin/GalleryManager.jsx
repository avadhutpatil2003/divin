import { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { X, Edit, Trash2, Plus, Image as ImageIcon, Loader2, Save, ExternalLink } from 'lucide-react';

const categories = ['Spiritual', 'Abstract', 'Nature'];

export default function GalleryManager() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  
  // Forms state
  const [uploadForm, setUploadForm] = useState({
    title: '',
    size: '',
    medium: '',
    category: 'Spiritual',
    url: '',
    description: ''
  });
  
  const [editForm, setEditForm] = useState({
    title: '',
    size: '',
    medium: '',
    category: 'Spiritual',
    url: '',
    description: ''
  });

  // Fetch artworks
  const fetchArtworks = async () => {
    setLoading(true);
    setError(null);
    try {
      const querySnapshot = await getDocs(collection(db, 'artworks'));
      const items = querySnapshot.docs.map(d => ({
        id: d.id,
        ...d.data()
      }));
      // Sort: newest first
      items.sort((a, b) => {
        const dateA = a.createdAt?.seconds || 0;
        const dateB = b.createdAt?.seconds || 0;
        return dateB - dateA;
      });
      setArtworks(items);
    } catch (error) {
      console.error("Error fetching artworks:", error);
      setError(error.message || "Failed to fetch artworks. Please check permissions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArtworks();
  }, []);

  // Upload handler
  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    try {
      // Default placeholder if url is empty
      const imageUrl = uploadForm.url.trim() || `https://picsum.photos/seed/${encodeURIComponent(uploadForm.title)}/900/800`;
      
      await addDoc(collection(db, 'artworks'), {
        title: uploadForm.title,
        size: uploadForm.size,
        medium: uploadForm.medium,
        category: uploadForm.category,
        url: imageUrl,
        description: uploadForm.description,
        createdAt: serverTimestamp()
      });
      
      setIsUploadOpen(false);
      setUploadForm({
        title: '',
        size: '',
        medium: '',
        category: 'Spiritual',
        url: '',
        description: ''
      });
      fetchArtworks();
    } catch (error) {
      console.error("Error uploading artwork:", error);
      alert("Failed to upload artwork. Please try again.");
    }
  };

  // Edit click
  const startEdit = (artwork) => {
    setEditForm({
      title: artwork.title || '',
      size: artwork.size || '',
      medium: artwork.medium || '',
      category: artwork.category || 'Spiritual',
      url: artwork.url || '',
      description: artwork.description || ''
    });
    setIsEditMode(true);
  };

  // Save edit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!selectedArtwork) return;
    
    try {
      const artRef = doc(db, 'artworks', selectedArtwork.id);
      const updatedData = {
        title: editForm.title,
        size: editForm.size,
        medium: editForm.medium,
        category: editForm.category,
        url: editForm.url || `https://picsum.photos/seed/${encodeURIComponent(editForm.title)}/900/800`,
        description: editForm.description
      };
      
      await updateDoc(artRef, updatedData);
      
      setSelectedArtwork({
        ...selectedArtwork,
        ...updatedData
      });
      setIsEditMode(false);
      fetchArtworks();
    } catch (error) {
      console.error("Error updating artwork:", error);
      alert("Failed to save changes.");
    }
  };

  // Delete handler
  const handleDelete = async (artworkId) => {
    if (!window.confirm("Are you sure you want to delete this artwork?")) return;
    
    try {
      await deleteDoc(doc(db, 'artworks', artworkId));
      setSelectedArtwork(null);
      setIsEditMode(false);
      fetchArtworks();
    } catch (error) {
      console.error("Error deleting artwork:", error);
      alert("Failed to delete artwork.");
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">Gallery Manager</h1>
          <p className="text-gray-500 text-sm mt-1">Add, update, or remove artworks from your public gallery.</p>
        </div>
        <button
          onClick={() => setIsUploadOpen(true)}
          className="flex items-center gap-2 bg-brand-primary text-white hover:bg-brand-secondary px-5 py-2.5 rounded-lg shadow-md font-medium transition-all duration-200"
          style={{ background: '#12103a' }}
        >
          <Plus size={18} className="text-brand-accent" />
          <span>Upload Artwork</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm">
          <p className="font-semibold">Failed to fetch data:</p>
          <p className="text-xs mt-0.5">{error}</p>
        </div>
      )}

      {/* Grid of Artworks */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <Loader2 className="w-10 h-10 animate-spin text-brand-accent" />
          <p className="text-sm text-gray-400 font-medium">Fetching gallery artworks...</p>
        </div>
      ) : artworks.length === 0 ? (
        <div className="text-center py-20 bg-white border border-dashed border-gray-200 rounded-2xl p-8">
          <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-950 mb-1">No Artworks Found</h3>
          <p className="text-gray-500 text-sm max-w-sm mx-auto mb-6">Upload your first artwork to start displaying it in the gallery.</p>
          <button
            onClick={() => setIsUploadOpen(true)}
            className="inline-flex items-center gap-2 bg-brand-primary text-white hover:bg-brand-secondary px-4 py-2 rounded-lg font-medium transition-all"
            style={{ background: '#12103a' }}
          >
            <Plus size={16} className="text-brand-accent" />
            <span>Upload Artwork</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {artworks.map((art) => (
            <div
              key={art.id}
              onClick={() => {
                setSelectedArtwork(art);
                setIsEditMode(false);
              }}
              className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-brand-accent/30 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-gray-50 relative">
                <img
                  src={art.url}
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = `https://picsum.photos/seed/${encodeURIComponent(art.title || art.id)}/400/300`;
                  }}
                />
                <div className="absolute top-2 right-2 bg-black/60 text-brand-accent text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider scale-90 backdrop-blur-xs">
                  {art.category}
                </div>
              </div>
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-semibold text-gray-900 text-lg line-clamp-1">{art.title}</h3>
                  <p className="text-gray-500 text-xs mt-1">{art.medium}</p>
                </div>
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-50">
                  <span className="text-gray-400 text-xs">{art.size}</span>
                  <span className="text-brand-accent text-xs font-semibold group-hover:underline flex items-center gap-1">
                    Manage Details &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ─── Detail & Action Modal ─── */}
      {selectedArtwork && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div
            className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl flex flex-col md:flex-row overflow-hidden border border-gray-100 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Preview Side */}
            <div className="md:w-1/2 bg-gray-950 flex flex-col items-center justify-center p-4 relative min-h-[300px] md:min-h-0">
              <img
                src={isEditMode ? editForm.url : selectedArtwork.url}
                alt={selectedArtwork.title}
                className="max-h-[50vh] max-w-full object-contain rounded-lg shadow-lg"
                onError={(e) => {
                  e.target.src = `https://picsum.photos/seed/${encodeURIComponent(isEditMode ? editForm.title : selectedArtwork.title)}/600/500`;
                }}
              />
              <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-md text-xs text-gray-300">
                Image Preview
              </div>
            </div>

            {/* Content / Edit Side */}
            <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
              {/* Header section inside modal */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-xs uppercase tracking-widest font-semibold text-brand-accent">
                    {isEditMode ? "Edit Artwork Details" : selectedArtwork.category}
                  </span>
                  <h2 className="text-2xl font-serif font-bold text-gray-900 mt-1">
                    {isEditMode ? "Update Masterpiece" : selectedArtwork.title}
                  </h2>
                </div>
                <button
                  onClick={() => {
                    setSelectedArtwork(null);
                    setIsEditMode(false);
                  }}
                  className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              {/* Form or Info Display */}
              {isEditMode ? (
                <form onSubmit={handleEditSubmit} className="space-y-4 flex-grow">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Artwork Title
                    </label>
                    <input
                      type="text"
                      required
                      value={editForm.title}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        Category
                      </label>
                      <select
                        value={editForm.category}
                        onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent bg-white"
                      >
                        {categories.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        Dimensions (Size)
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 24×36 in"
                        value={editForm.size}
                        onChange={(e) => setEditForm({ ...editForm, size: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Medium
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Oil on Canvas"
                      value={editForm.medium}
                      onChange={(e) => setEditForm({ ...editForm, medium: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent"
                    />
                  </div>
                   <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Image URL (leave blank for random seed)
                    </label>
                    <input
                      type="text"
                      placeholder="https://..."
                      value={editForm.url}
                      onChange={(e) => setEditForm({ ...editForm, url: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Description / Story
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Enter painting description or backstory..."
                      value={editForm.description}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent resize-none text-xs"
                    />
                  </div>

                  <div className="flex gap-3 pt-4 mt-6 border-t border-gray-100">
                    <button
                      type="submit"
                      className="flex-1 flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-lg font-medium text-sm transition-all"
                    >
                      <Save size={16} />
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditMode(false)}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-lg font-medium text-sm transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex-grow flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Information detail display */}
                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-3">
                      <div className="grid grid-cols-3 py-1.5 border-b border-gray-200/50">
                        <span className="text-xs text-gray-400 font-medium uppercase">Category</span>
                        <span className="col-span-2 text-sm text-gray-900 font-semibold">{selectedArtwork.category}</span>
                      </div>
                      <div className="grid grid-cols-3 py-1.5 border-b border-gray-200/50">
                        <span className="text-xs text-gray-400 font-medium uppercase">Medium</span>
                        <span className="col-span-2 text-sm text-gray-900 font-medium">{selectedArtwork.medium}</span>
                      </div>
                      <div className="grid grid-cols-3 py-1.5 border-b border-gray-200/50">
                        <span className="text-xs text-gray-400 font-medium uppercase">Dimensions</span>
                        <span className="col-span-2 text-sm text-gray-900 font-medium">{selectedArtwork.size}</span>
                      </div>
                      <div className="grid grid-cols-3 py-1.5">
                        <span className="text-xs text-gray-400 font-medium uppercase">Image URL</span>
                        <span className="col-span-2 text-xs text-gray-500 font-mono break-all line-clamp-2 pr-4 flex items-center gap-1">
                          {selectedArtwork.url}
                          <a href={selectedArtwork.url} target="_blank" rel="noreferrer" className="text-brand-accent hover:underline">
                            <ExternalLink size={12} />
                          </a>
                        </span>
                      </div>
                      {selectedArtwork.description && (
                        <div className="mt-3 pt-3 border-t border-gray-200/50">
                          <span className="text-xs text-gray-400 font-medium uppercase block mb-1">Description</span>
                          <p className="text-xs text-gray-600 leading-relaxed italic pr-2">"{selectedArtwork.description}"</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-6 mt-8 border-t border-gray-100">
                    <button
                      onClick={() => startEdit(selectedArtwork)}
                      className="flex-1 flex justify-center items-center gap-2 bg-brand-primary text-white hover:bg-brand-secondary py-2.5 rounded-lg font-medium text-sm transition-all"
                      style={{ background: '#12103a' }}
                    >
                      <Edit size={16} className="text-brand-accent" />
                      Edit Details
                    </button>
                    <button
                      onClick={() => handleDelete(selectedArtwork.id)}
                      className="flex-1 flex justify-center items-center gap-2 border border-red-200 hover:border-red-300 text-red-600 hover:bg-red-50 py-2.5 rounded-lg font-medium text-sm transition-all"
                    >
                      <Trash2 size={16} />
                      Delete Artwork
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ─── Upload / New Artwork Modal ─── */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div
            className="bg-white rounded-2xl max-w-lg w-full shadow-2xl p-6 sm:p-8 border border-gray-100 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-serif font-bold text-gray-900">Upload New Artwork</h2>
                <p className="text-gray-500 text-xs mt-1">Fill out the artwork specifications to publish to the gallery.</p>
              </div>
              <button
                onClick={() => setIsUploadOpen(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Artwork Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter title (e.g. Whispering Forest)"
                  value={uploadForm.title}
                  onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Category
                  </label>
                  <select
                    value={uploadForm.category}
                    onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent bg-white"
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Dimensions (Size)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 24×36 in"
                    value={uploadForm.size}
                    onChange={(e) => setUploadForm({ ...uploadForm, size: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Medium
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Oil on Canvas"
                  value={uploadForm.medium}
                  onChange={(e) => setUploadForm({ ...uploadForm, medium: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Image URL (leave blank for random seed)
                </label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={uploadForm.url}
                  onChange={(e) => setUploadForm({ ...uploadForm, url: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Description / Story
                </label>
                <textarea
                  rows={3}
                  placeholder="Enter painting description or backstory..."
                  value={uploadForm.description}
                  onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-accent resize-none text-xs"
                />
              </div>

              <div className="flex gap-3 pt-6 border-t border-gray-100 mt-8">
                <button
                  type="submit"
                  className="flex-1 flex justify-center items-center gap-2 bg-brand-primary text-white hover:bg-brand-secondary py-2.5 rounded-lg font-medium text-sm transition-all"
                  style={{ background: '#12103a' }}
                >
                  <Plus size={16} className="text-brand-accent" />
                  Publish Artwork
                </button>
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-lg font-medium text-sm transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
