// Simple utility functions for testing
export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

export const formatTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp)
  const now = new Date()
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
  
  if (diffInHours < 1) {
    return '今'
  } else if (diffInHours < 24) {
    return `${diffInHours}時間前`
  } else {
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}日前`
  }
}

export const validatePostContent = (content: string): { isValid: boolean; error?: string } => {
  if (!content.trim()) {
    return { isValid: false, error: '投稿内容を入力してください' }
  }
  
  if (content.length > 280) {
    return { isValid: false, error: '投稿は280文字以内で入力してください' }
  }
  
  return { isValid: true }
}

describe('Utility Functions', () => {
  describe('formatNumber', () => {
    it('formats numbers less than 1000 correctly', () => {
      expect(formatNumber(0)).toBe('0')
      expect(formatNumber(123)).toBe('123')
      expect(formatNumber(999)).toBe('999')
    })

    it('formats numbers in thousands correctly', () => {
      expect(formatNumber(1000)).toBe('1.0K')
      expect(formatNumber(1500)).toBe('1.5K')
      expect(formatNumber(9999)).toBe('10.0K')
      expect(formatNumber(12345)).toBe('12.3K')
    })

    it('formats numbers in millions correctly', () => {
      expect(formatNumber(1000000)).toBe('1.0M')
      expect(formatNumber(1500000)).toBe('1.5M')
      expect(formatNumber(1234567)).toBe('1.2M')
    })
  })

  describe('formatTimestamp', () => {
    beforeEach(() => {
      // Mock current time to 2024-01-15 12:00:00
      jest.useFakeTimers()
      jest.setSystemTime(new Date('2024-01-15T12:00:00Z'))
    })

    afterEach(() => {
      jest.useRealTimers()
    })

    it('formats recent timestamps correctly', () => {
      const recentTime = new Date('2024-01-15T11:30:00Z').toISOString()
      expect(formatTimestamp(recentTime)).toBe('今')
    })

    it('formats timestamps in hours correctly', () => {
      const twoHoursAgo = new Date('2024-01-15T10:00:00Z').toISOString()
      expect(formatTimestamp(twoHoursAgo)).toBe('2時間前')
    })

    it('formats timestamps in days correctly', () => {
      const twoDaysAgo = new Date('2024-01-13T12:00:00Z').toISOString()
      expect(formatTimestamp(twoDaysAgo)).toBe('2日前')
    })
  })

  describe('validatePostContent', () => {
    it('validates empty content', () => {
      const result = validatePostContent('')
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('投稿内容を入力してください')
    })

    it('validates whitespace-only content', () => {
      const result = validatePostContent('   ')
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('投稿内容を入力してください')
    })

    it('validates content within limit', () => {
      const validContent = 'これは有効な投稿内容です。'
      const result = validatePostContent(validContent)
      expect(result.isValid).toBe(true)
      expect(result.error).toBeUndefined()
    })

    it('validates content exceeding limit', () => {
      const longContent = 'a'.repeat(281)
      const result = validatePostContent(longContent)
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('投稿は280文字以内で入力してください')
    })

    it('validates content at exact limit', () => {
      const exactContent = 'a'.repeat(280)
      const result = validatePostContent(exactContent)
      expect(result.isValid).toBe(true)
      expect(result.error).toBeUndefined()
    })
  })
}) 