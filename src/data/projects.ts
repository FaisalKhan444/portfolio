export type Project = {
  id: string
  title: string
  description: string
  github?: string
  live?: string
  image?: string
  tags?: string[]
}

export const PROJECTS: Project[] = [
  {
    id: 'larper',
    title: 'Larper (In Progress)',
    description:
      'Terminal AI assistant using hybrid RAG, graph search, and contextual embeddings.',
    github: 'https://github.com/FaisalKhan444/Larper',
    image: '/larper.png',
    tags: [
      'Hybrid RAG',
      'Graph RAG',
      'Vector Embeddings',
      'TUI',
      'AI Assistant',
    ],
  },

  {
    id: 'text-recognizer',
    title: 'Text Recognizer',
    description:
      'A deeplearning model(ResNet Transformer) that can detect and recognize sequential text from images using OCR.',
    github: 'https://github.com/FaisalKhan444/OCR_Text_Recognizer',
    tags: ['Deep Learning', 'OCR', 'Image Processing', 'Text Recognition'],
  },

  {
    id: 'edu-master',
    title: 'Edu-Master',
    description:
      'A nextjs-based school system that simplifies admin workflows, student data, and daily operations.',
    github: 'https://github.com/FaisalKhan444/Edu-Master',
    tags: ['NextJs', 'SupaBase', 'Full Stack'],
  },
    {
    id: 'offline-local-chatbot',
    title: 'Offline Personal Chat Assistant',
    description:
      'A local AI chat assistant that works offline, providing seamless conversation experiences without an internet connection.',
    github: 'https://github.com/FaisalKhan444/Offline-Personal-AI-Assistant',
    image: '/offlinechatbot.png',
    tags: ['AI', 'Chatbot', 'Offline', 'Natural Language Processing'],
  },

]

export function getProjectById(id: string) {
  return PROJECTS.find((p) => p.id === id)
}

export default PROJECTS
