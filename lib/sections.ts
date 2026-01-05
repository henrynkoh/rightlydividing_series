export interface Section {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

// Helper functions for localStorage
function getSectionsFromStorage(): Section[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('rightlydividing-sections');
  if (!stored) {
    // Default sections
    const defaultSections: Section[] = [
      {
        id: '1',
        title: 'The Foundation of Rightly Dividing',
        content: 'This is the foundation section content. Rightly dividing the word of truth is essential for clear communication and understanding of God\'s word.',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem('rightlydividing-sections', JSON.stringify(defaultSections));
    return defaultSections;
  }
  return JSON.parse(stored);
}

function saveSectionsToStorage(sections: Section[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('rightlydividing-sections', JSON.stringify(sections));
}

export function getAllSections(): Section[] {
  return getSectionsFromStorage();
}

export function getSectionById(id: string): Section | undefined {
  const sections = getSectionsFromStorage();
  return sections.find(section => section.id === id);
}

export function createSection(title: string, content: string): Section {
  const sections = getSectionsFromStorage();
  const newSection: Section = {
    id: Date.now().toString(),
    title,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  sections.push(newSection);
  saveSectionsToStorage(sections);
  return newSection;
}

export function updateSection(id: string, title: string, content: string): Section | null {
  const sections = getSectionsFromStorage();
  const section = sections.find(s => s.id === id);
  if (!section) return null;
  
  section.title = title;
  section.content = content;
  section.updatedAt = new Date().toISOString();
  saveSectionsToStorage(sections);
  return section;
}

export function deleteSection(id: string): boolean {
  const sections = getSectionsFromStorage();
  const index = sections.findIndex(s => s.id === id);
  if (index === -1) return false;
  sections.splice(index, 1);
  saveSectionsToStorage(sections);
  return true;
}

