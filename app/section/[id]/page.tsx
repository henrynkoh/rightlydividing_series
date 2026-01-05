'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSectionById, updateSection, deleteSection } from '@/lib/sections';
import type { Section } from '@/lib/sections';

export default function SectionPage() {
  const params = useParams();
  const router = useRouter();
  const [section, setSection] = useState<Section | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = params.id as string;
    const found = getSectionById(id);
    if (found) {
      setSection(found);
      setTitle(found.title);
      setContent(found.content);
    }
    setIsLoading(false);
  }, [params.id]);

  const handleSave = () => {
    if (!section) return;
    
    const updated = updateSection(section.id, title, content);
    if (updated) {
      setSection(updated);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    if (!section || !confirm('Are you sure you want to delete this section?')) return;
    
    deleteSection(section.id);
    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!section) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Section not found</p>
          <Link href="/" className="text-indigo-600 hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
        {/* Navigation */}
        <div className="mb-6 flex justify-between items-center">
          <Link
            href="/"
            className="text-indigo-600 hover:underline font-semibold"
          >
            ← Back to All Sections
          </Link>
          <div className="flex gap-2">
            {!isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
                >
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Delete
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setTitle(section.title);
                    setContent(section.content);
                  }}
                  className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>

        {/* A4 Page Container */}
        <div className="a4-page bg-white rounded-xl shadow-lg">
          {isEditing ? (
            <div className="space-y-6">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-4xl font-bold text-gray-900 border-b-2 border-indigo-500 pb-2 focus:outline-none"
                placeholder="Section Title"
              />
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full min-h-[400px] text-lg text-gray-700 leading-relaxed focus:outline-none resize-none border border-gray-200 rounded-lg p-4"
                placeholder="Section content (1-2 pages max)"
              />
              <div className="text-sm text-gray-500">
                Character count: {content.length} (Approx. {Math.ceil(content.length / 2000)} pages)
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Title with gradient matching appendix style */}
              <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">
                <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                  {section.title}
                </span>
              </h1>
              
              {/* Content with proper formatting */}
              <div className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
                {section.content}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

