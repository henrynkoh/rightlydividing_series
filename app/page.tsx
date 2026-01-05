'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getAllSections, type Section } from '@/lib/sections';

export default function HomePage() {
  const router = useRouter();
  const [sections, setSections] = useState<Section[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadSections = () => {
    const loadedSections = getAllSections();
    setSections(loadedSections);
    setIsLoading(false);
  };

  useEffect(() => {
    loadSections();
    
    // Listen for storage changes (when sections are added/edited in other tabs)
    const handleStorageChange = () => {
      loadSections();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Also check on focus (when user returns to tab)
    window.addEventListener('focus', loadSections);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', loadSections);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
            Rightly Dividing Sections
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A collection of rightly dividing topics and teachings
          </p>
          <Link
            href="/new"
            className="inline-block bg-gradient-to-r from-indigo-600 to-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
          >
            + Add New Section
          </Link>
        </div>

        {/* Sections Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading sections...</p>
          </div>
        ) : sections.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No sections yet. Create your first section!</p>
            <Link
              href="/new"
              className="inline-block bg-gradient-to-r from-indigo-600 to-pink-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Create Section
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section) => (
              <Link
                key={section.id}
                href={`/section/${section.id}`}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-indigo-500"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {section.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {section.content.substring(0, 150)}...
                </p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>Updated: {new Date(section.updatedAt).toLocaleDateString()}</span>
                  <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
                    View →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

