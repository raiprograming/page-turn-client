import { useLocation, useNavigate } from 'react-router'

const navPaths: Record<string, string> = {
  Home: '/',
  Read: '/read',
  News: '/news',
  Library: '/library',
  Profile: '/profile',
}

export const useLayout = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const handleNavItemClick = (label: string) => {
    const path = navPaths[label]
    if (path) {
      navigate(path)
    }
  }

  const isNavItemActive = (label: string) => pathname === navPaths[label]
  const isBookReadPage = /^\/read\/[^/]+\/?$/.test(pathname)

  return { handleNavItemClick, isNavItemActive, isBookReadPage }
}
