import React from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import AppLayout from '@cloudscape-design/components/app-layout'
import TopNavigation from '@cloudscape-design/components/top-navigation'
import SideNavigation from '@cloudscape-design/components/side-navigation'
import Portfolio from './pages/Portfolio'
import Projects from './pages/Projects'
import About from './pages/About'
import Contact from './pages/Contact'

const AppContent: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const navigationItems = [
    { type: 'link', text: 'Portfolio', href: '/portfolio' },
    { type: 'divider' },
    { type: 'link', text: 'Projects', href: '/projects' },
    { type: 'link', text: 'About', href: '/about' },
    { type: 'link', text: 'Contact', href: '/contact' },
  ] as const

  const topNavigationUtilities = [
    {
      type: 'button',
      text: 'GitHub',
      href: 'https://github.com',
      external: true,
      externalIconAriaLabel: ' (opens in a new tab)'
    }
  ] as const

  return (
    <>
      <TopNavigation
        identity={{
          href: '#',
          title: 'Portfolio'
        }}
        utilities={topNavigationUtilities}
      />
      <AppLayout
        navigation={
          <SideNavigation
            header={{ href: '#', text: 'Menu' }}
            items={navigationItems}
            activeHref={location.pathname}
            onFollow={(event) => {
              if (!event.detail.external) {
                event.preventDefault()
                navigate(event.detail.href)
              }
            }}
          />
        }
        content={
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        }
        toolsHide
        navigationHide={false}
      />
    </>
  )
}

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App