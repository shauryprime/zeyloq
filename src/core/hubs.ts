export type HubId =
  | 'command'
  | 'atlas'
  | 'roadmaps'
  | 'studio'
  | 'arena'
  | 'prep'
  | 'resume'
  | 'radar'
  | 'guild'
  | 'identity';

export type SceneMode =
  | 'hero'
  | 'tunnel'
  | 'atlas'
  | 'roadmaps'
  | 'studio'
  | 'arena'
  | 'prep'
  | 'resume'
  | 'radar'
  | 'guild'
  | 'identity';

export interface HubMeta {
  id: HubId;
  num: string;
  title: string;
  titleHi: string;
  tagline: string;
  taglineHi: string;
  category: 'Core' | 'Build' | 'Career' | 'Community';
  accent: string;
  scene: SceneMode;
}

export const HUBS: HubMeta[] = [
  {
    id: 'command',
    num: '01',
    title: 'COMMAND',
    titleHi: 'कमांड सेंटर',
    tagline: 'Daily focus, Pomodoro, Exam Mode & XP engine',
    taglineHi: 'दैनिक फोकस, पोमोडोरो, एग्जाम मोड और XP इंजन',
    category: 'Core',
    accent: '#4aff8a',
    scene: 'hero'
  },
  {
    id: 'atlas',
    num: '02',
    title: 'ATLAS',
    titleHi: 'रोल एटलस',
    tagline: '20 tech roles, India pay bands & Fit Quiz',
    taglineHi: '20 टेक रोल, इंडिया सैलरी बैंड और फिट क्विज़',
    category: 'Core',
    accent: '#b16dff',
    scene: 'atlas'
  },
  {
    id: 'roadmaps',
    num: '03',
    title: 'ROADMAPS',
    titleHi: 'रोडमैप्स',
    tagline: '6 tracks, 96 nodes, ETA calculator & notes',
    taglineHi: '6 ट्रैक, 96 नोड्स, ETA कैलकुलेटर और नोट्स',
    category: 'Core',
    accent: '#2cf3ff',
    scene: 'roadmaps'
  },
  {
    id: 'studio',
    num: '04',
    title: 'STUDIO',
    titleHi: 'प्रोजेक्ट स्टूडियो',
    tagline: '10 blueprints, DB/API schema & Twist Generator',
    taglineHi: '10 ब्लूप्रिंट, DB/API स्कीमा और ट्विस्ट जेनरेटर',
    category: 'Build',
    accent: '#4aff8a',
    scene: 'studio'
  },
  {
    id: 'arena',
    num: '05',
    title: 'ARENA',
    titleHi: 'DSA एरीना',
    tagline: '24 pattern DSA Qs, spaced repetition & Quiz Battle',
    taglineHi: '24 पैटर्न DSA प्रश्न, रिवीज़न और क्विज़ बैटल',
    category: 'Build',
    accent: '#2cf3ff',
    scene: 'arena'
  },
  {
    id: 'prep',
    num: '06',
    title: 'PREP BRIDGE',
    titleHi: 'प्रेप ब्रिज',
    tagline: 'Dual Exam/Interview CS, Aptitude, SD & HR',
    taglineHi: 'एग्जाम/इंटरव्यू CS, एप्टीट्यूड, SD और HR',
    category: 'Build',
    accent: '#b16dff',
    scene: 'prep'
  },
  {
    id: 'resume',
    num: '07',
    title: 'RESUME & ATS',
    titleHi: 'रिज़्यूमे & ATS',
    tagline: 'Live A4 PDF, JD match %, versions & Cold DM',
    taglineHi: 'लाइव A4 PDF, JD मैच %, वर्ज़न और कोल्ड DM',
    category: 'Career',
    accent: '#ffd479',
    scene: 'resume'
  },
  {
    id: 'radar',
    num: '08',
    title: 'RADAR',
    titleHi: 'रडार',
    tagline: 'Opportunities feed & 5-stage Kanban tracker',
    taglineHi: 'अवसर फीड और 5-स्टेज कैनबन ट्रैकर',
    category: 'Career',
    accent: '#4aff8a',
    scene: 'radar'
  },
  {
    id: 'guild',
    num: '09',
    title: 'GUILD',
    titleHi: 'गिल्ड',
    tagline: '6 squads, Placement Diaries & Weekly Sprints',
    taglineHi: '6 स्क्वाड, प्लेसमेंट डायरी और वीकली स्प्रिंट',
    category: 'Community',
    accent: '#b16dff',
    scene: 'guild'
  },
  {
    id: 'identity',
    num: '10',
    title: 'IDENTITY',
    titleHi: 'आइडेंटिटी',
    tagline: 'Proof-of-Work card & CGPA / CTC / JSON tools',
    taglineHi: 'प्रूफ-ऑफ-वर्क कार्ड और CGPA / CTC / JSON टूल्स',
    category: 'Community',
    accent: '#ffd479',
    scene: 'identity'
  }
];

export const getRank = (xp: number): { label: string; color: string; next: number } => {
  if (xp < 150) return { label: 'Explorer', color: '#9ca3af', next: 150 };
  if (xp < 400) return { label: 'Builder', color: '#2cf3ff', next: 400 };
  if (xp < 800) return { label: 'Architect', color: '#4aff8a', next: 800 };
  if (xp < 1400) return { label: 'Vanguard', color: '#b16dff', next: 1400 };
  return { label: 'Apex Founder', color: '#ffd479', next: 2500 };
};
