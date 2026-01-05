'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createSection } from '@/lib/sections';
import type { Section } from '@/lib/sections';

export default function NewSectionPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    const newSection = createSection(title, content);
    
    // Save to localStorage
    const stored = localStorage.getItem('rightlydividing-sections');
    let sections: Section[] = stored ? JSON.parse(stored) : [];
    sections.push(newSection);
    localStorage.setItem('rightlydividing-sections', JSON.stringify(sections));
    
    router.push(`/section/${newSection.id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
        {/* Navigation */}
        <div className="mb-6">
          <Link
            href="/"
            className="text-indigo-600 hover:underline font-semibold"
          >
            ← Back to All Sections
          </Link>
        </div>

        {/* A4 Page Container */}
        <div className="a4-page bg-white rounded-xl shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Section Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-4xl font-bold text-gray-900 border-b-2 border-indigo-500 pb-2 focus:outline-none"
                placeholder="Enter section title..."
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Content (1-2 pages max)
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full min-h-[400px] text-lg text-gray-700 leading-relaxed focus:outline-none border border-gray-300 rounded-lg p-4 resize-none"
                placeholder="Enter section content... (Minimum 1 page, Maximum 2 pages)"
                required
              />
              <p className="text-sm text-gray-500 mt-2">
                Character count: {content.length} (Approx. {Math.ceil(content.length / 2000)} pages)
                {content.length > 4000 && (
                  <span className="text-red-600 ml-2">⚠️ Content exceeds 2 pages limit</span>
                )}
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-gradient-to-r from-indigo-600 to-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
              >
                Create Section
              </button>
              <Link
                href="/"
                className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

