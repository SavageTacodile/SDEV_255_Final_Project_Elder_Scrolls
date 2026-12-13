export interface Course {
  id: string
  number: string
  name: string
  description: string
  subject: string
  credits: number
  createdBy?: string | null
  createdByUsername?: string | null
}

export type CourseInput = Omit<Course, 'id' | 'createdBy' | 'createdByUsername'>
