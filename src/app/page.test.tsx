import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import Home from './page'

// Mock the useState hook to test state changes
jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn(),
}))

describe('Home Component', () => {
  const mockPosts = [
    {
      id: '1',
      author: {
        name: '田中 太郎',
        username: 'tanaka_taro',
        avatar: 'https://example.com/avatar1.jpg',
        verified: true
      },
      content: 'テスト投稿です',
      timestamp: '2時間前',
      likes: 10,
      retweets: 5,
      replies: 2,
      isLiked: false,
      isRetweeted: false
    }
  ]

  const mockSetPosts = jest.fn()
  const mockSetNewPost = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    const { useState } = require('react')
    useState
      .mockReturnValueOnce([mockPosts, mockSetPosts])
      .mockReturnValueOnce(['', mockSetNewPost])
  })

  it('renders the main page with correct title', () => {
    render(<Home />)
    
    expect(screen.getByText('SNS App')).toBeInTheDocument()
    // Use more specific selector for the header
    expect(screen.getByRole('heading', { name: 'ホーム' })).toBeInTheDocument()
  })

  it('renders navigation items', () => {
    render(<Home />)
    
    // Use getAllByText to get all navigation items
    const homeLinks = screen.getAllByText('ホーム')
    expect(homeLinks.length).toBeGreaterThan(0)
    expect(screen.getByText('話題を検索')).toBeInTheDocument()
    expect(screen.getByText('通知')).toBeInTheDocument()
    expect(screen.getByText('メッセージ')).toBeInTheDocument()
  })

  it('renders post creation form', () => {
    render(<Home />)
    
    expect(screen.getByPlaceholderText('いまどうしてる？')).toBeInTheDocument()
    // Use getAllByText and check for the form submit button specifically
    const submitButtons = screen.getAllByText('投稿する')
    expect(submitButtons.length).toBeGreaterThan(0)
  })

  it('renders posts in timeline', () => {
    render(<Home />)
    
    expect(screen.getByText('田中 太郎')).toBeInTheDocument()
    expect(screen.getByText('テスト投稿です')).toBeInTheDocument()
    expect(screen.getByText('@tanaka_taro')).toBeInTheDocument()
  })

  it('shows verified badge for verified users', () => {
    render(<Home />)
    
    // Check if verified badge (✓) is present
    const verifiedBadge = screen.getByText('✓')
    expect(verifiedBadge).toBeInTheDocument()
    expect(verifiedBadge).toHaveClass('text-blue-500')
  })

  it('renders interaction buttons', () => {
    render(<Home />)
    
    // Check for interaction buttons (using emoji text)
    expect(screen.getByText('💬')).toBeInTheDocument()
    expect(screen.getByText('🔄')).toBeInTheDocument()
    expect(screen.getByText('🤍')).toBeInTheDocument()
    expect(screen.getByText('📤')).toBeInTheDocument()
  })

  it('renders trend sidebar', () => {
    render(<Home />)
    
    expect(screen.getByText('いまどうしてる？')).toBeInTheDocument()
    expect(screen.getByText('#NextJS15')).toBeInTheDocument()
    expect(screen.getByText('#TypeScript')).toBeInTheDocument()
  })

  it('renders search input', () => {
    render(<Home />)
    
    const searchInput = screen.getByPlaceholderText('検索')
    expect(searchInput).toBeInTheDocument()
  })
})

describe('Post Interaction Tests', () => {
  const mockPosts = [
    {
      id: '1',
      author: {
        name: '田中 太郎',
        username: 'tanaka_taro',
        avatar: 'https://example.com/avatar1.jpg',
        verified: true
      },
      content: 'テスト投稿です',
      timestamp: '2時間前',
      likes: 10,
      retweets: 5,
      replies: 2,
      isLiked: false,
      isRetweeted: false
    }
  ]

  const mockSetPosts = jest.fn()
  const mockSetNewPost = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    const { useState } = require('react')
    useState
      .mockReturnValueOnce([mockPosts, mockSetPosts])
      .mockReturnValueOnce(['', mockSetNewPost])
  })

  it('allows typing in post creation form', () => {
    render(<Home />)
    
    const textarea = screen.getByPlaceholderText('いまどうしてる？')
    fireEvent.change(textarea, { target: { value: '新しい投稿です' } })
    
    expect(mockSetNewPost).toHaveBeenCalledWith('新しい投稿です')
  })

  it('disables submit button when post is empty', () => {
    render(<Home />)
    
    // Find the form submit button specifically
    const submitButtons = screen.getAllByText('投稿する')
    const formSubmitButton = submitButtons.find(button => 
      button.getAttribute('type') === 'submit'
    )
    expect(formSubmitButton).toBeDisabled()
  })
})

describe('Component Structure Tests', () => {
  const mockPosts = []
  const mockSetPosts = jest.fn()
  const mockSetNewPost = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    const { useState } = require('react')
    useState
      .mockReturnValueOnce([mockPosts, mockSetPosts])
      .mockReturnValueOnce(['', mockSetNewPost])
  })

  it('has correct layout structure', () => {
    render(<Home />)
    
    // Check for main layout elements
    const mainContainer = document.querySelector('.min-h-screen')
    expect(mainContainer).toBeInTheDocument()
    
    const sidebar = document.querySelector('aside')
    expect(sidebar).toBeInTheDocument()
    
    const mainContent = document.querySelector('main')
    expect(mainContent).toBeInTheDocument()
  })

  it('applies correct CSS classes', () => {
    render(<Home />)
    
    const container = document.querySelector('.min-h-screen')
    expect(container).toHaveClass('bg-white', 'dark:bg-black')
    
    const header = document.querySelector('header')
    expect(header).toHaveClass('sticky', 'top-0', 'z-50')
  })
}) 