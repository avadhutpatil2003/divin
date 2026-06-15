import { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import { collection, getDocs } from 'firebase/firestore';
import { Users, FileImage, MessageSquare, Loader2, Calendar, Mail, Tag } from 'lucide-react';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    inquiries: 0,
    artworks: 0,
    blogs: 0
  });
  const [recentInquiries, setRecentInquiries] = useState([]);

  useEffect(() => {
    async function fetchDashboardData() {
      setLoading(true);
      try {
        // Fetch artworks count
        const artworksSnapshot = await getDocs(collection(db, 'artworks'));
        const artworksCount = artworksSnapshot.size;

        // Fetch inquiries
        const inquiriesSnapshot = await getDocs(collection(db, 'inquiries'));
        const inquiriesCount = inquiriesSnapshot.size;
        
        const inquiriesList = inquiriesSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // Sort in JS: newest first
        inquiriesList.sort((a, b) => {
          const dateA = a.createdAt?.seconds || 0;
          const dateB = b.createdAt?.seconds || 0;
          return dateB - dateA;
        });

        // Fetch blogs
        let blogsCount = 0;
        try {
          const blogsSnapshot = await getDocs(collection(db, 'blogs'));
          blogsCount = blogsSnapshot.size;
        } catch (e) {
          console.log("Blogs collection might not exist yet:", e);
        }

        setStats({
          inquiries: inquiriesCount,
          artworks: artworksCount,
          blogs: blogsCount
        });
        setRecentInquiries(inquiriesList.slice(0, 5));
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  const statsList = [
    { name: 'Total Inquiries', stat: String(stats.inquiries), icon: MessageSquare, color: 'bg-blue-600' },
    { name: 'Gallery Items', stat: String(stats.artworks), icon: FileImage, color: 'bg-emerald-600' },
    { name: 'Blog Posts', stat: String(stats.blogs), icon: Users, color: 'bg-violet-600' },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <Loader2 className="w-10 h-10 animate-spin text-brand-accent" />
        <p className="text-sm text-gray-500 font-medium">Loading dashboard overview...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Real-time statistics and inquiries overview from Firestore.</p>
      </div>

      {/* Stats Grid */}
      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {statsList.map((item) => (
          <div
            key={item.name}
            className="relative bg-white pt-6 px-5 pb-6 shadow-xs rounded-2xl overflow-hidden border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow duration-300"
          >
            <div className={`rounded-xl p-3.5 text-white ${item.color} shadow-sm`}>
              <item.icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{item.name}</p>
              <dd className="flex items-baseline mt-1">
                <p className="text-3xl font-bold text-gray-900">{item.stat}</p>
              </dd>
            </div>
          </div>
        ))}
      </dl>
      
      {/* Recent Activity */}
      <div className="bg-white shadow-xs rounded-2xl p-6 sm:p-8 border border-gray-100">
        <h2 className="text-xl font-serif font-bold text-gray-900 mb-6">Recent Inquiries</h2>
        
        {recentInquiries.length === 0 ? (
          <div className="text-center py-10 bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
            <MessageSquare className="mx-auto h-10 w-10 text-gray-300 mb-2" />
            <p className="text-sm text-gray-500">No inquiries received yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentInquiries.map((inquiry) => {
              const date = inquiry.createdAt?.seconds 
                ? new Date(inquiry.createdAt.seconds * 1000).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })
                : 'Recent';

              return (
                <div 
                  key={inquiry.id} 
                  className="bg-gray-50/50 hover:bg-gray-50 border border-gray-100 rounded-xl p-5 transition-colors duration-200"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">{inquiry.name}</h3>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mt-1 flex-wrap">
                        <span className="flex items-center gap-1">
                          <Mail size={12} />
                          {inquiry.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Tag size={12} />
                          {inquiry.service || 'General Inquiry'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Calendar size={12} />
                      <span>{date}</span>
                      {inquiry.status === 'unread' && (
                        <span className="ml-1 bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider text-[9px]">
                          New
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-200/50 pt-3 whitespace-pre-line">
                    {inquiry.message}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
