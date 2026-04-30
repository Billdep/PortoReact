export type Achievement = {
  id: string
  title: string
  issuer: string
  year: number
  description?: string
  certificateUrl?: string
  link?: string
  type: 'award' | 'certification'
}

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Juara 3 5ME Business Plan',
    issuer: 'LPDP',
    year: 2025,
    description:
      'LPDP Business Competition 5 Million Entrepreneurs (5ME) 2045 adalah kompetisi bisnis yang diselenggarakan oleh LPDP untuk menjaring inovasi dari pengusaha rintisan maupun ide bisnis, menargetkan terciptanya 5 juta wirausaha baru menuju Indonesia Emas 2045.',
    type: 'award',
  },
  {
    id: '2',
    title: 'Using Python to Interact with the Operating System',
    issuer: 'Google',
    year: 2026,
    description:
      'Course covering Python execution, file I/O, subprocesses, Bash scripting, regular expressions, and automatic testing. Completed as part of the Google IT Automation with Python Professional Certificate.',
    type: 'certification',
  },
]
