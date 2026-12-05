export interface Course {
    id: string
    number: string
    name: string
    description: string
    subject: string
    credits: number
}

export type CourseInput = Omit<Course, 'id' | 'createdBy'>