import axios from 'axios'

const API_BASE = 'http://localhost:8000/api'

export interface ContentRequest {
  niche: string
  audience: string
  platform: 'Instagram' | 'YouTube'
}

export interface Caption {
  title: string
  text: string
  tone: string
}

export interface Hashtags {
  high_reach: string[]
  medium_reach: string[]
  niche_specific: string[]
}

export interface ContentTitle {
  title: string
  hook: string
  type: string
}

export interface CalendarDay {
  day: string
  date_label: string
  content_type: string
  topic: string
  caption_preview: string
  hashtags: string[]
  best_time: string
}

export interface GeneratedContent {
  captions: Caption[]
  hashtags: Hashtags
  titles: ContentTitle[]
  calendar: CalendarDay[]
  strategy_tip: string
}

export interface ContentResponse {
  success: boolean
  niche: string
  audience: string
  platform: string
  data: GeneratedContent
}

export const generateContent = async (req: ContentRequest): Promise<ContentResponse> => {
  const { data } = await axios.post<ContentResponse>(`${API_BASE}/generate`, req)
  return data
}
