import '@fontsource-variable/schibsted-grotesk'
import './styles.css'
import { Component, useEffect, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { About } from './pages/About'
import { Explore, SearchResults } from './pages/Explore'
import { Home } from './pages/Home'
import {
  Between,
  Community,
  Country,
  People,
  SavedPeople,
  Second,
  Topic,
  Trending,
} from './pages/Lists'
import { WorldMap } from './pages/Map'
import { Person } from './pages/Person'
import { Post } from './pages/Post'
import { Statistics } from './pages/Stats'
import { TimeMachine } from './pages/Time'
import { useRoute } from './router'
import { Shell } from './shell'
import { Card, Note } from './ui/people'

const PAGES: Record<string, [() => ReactNode, string]> = {
  '': [Home, ''],
  explore: [Explore, 'Explore'],
  search: [SearchResults, 'Search'],
  people: [People, 'People'],
  trending: [Trending, 'Trending'],
  topic: [Topic, 'Topic'],
  map: [WorldMap, 'World map'],
  country: [Country, 'Country'],
  stats: [Statistics, 'Statistics'],
  time: [TimeMachine, 'Time machine'],
  saved: [SavedPeople, 'Saved people'],
  person: [Person, 'Person'],
  post: [Post, 'Post'],
  second: [Second, 'One second'],
  community: [Community, 'Community'],
  between: [Between, 'Mutual friends'],
  about: [About, 'About'],
}

class Guard extends Component<{ children: ReactNode; at: string }, { error: Error | null }> {
  override state = { error: null as Error | null }
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  override componentDidUpdate(before: { at: string }) {
    if (before.at !== this.props.at && this.state.error) this.setState({ error: null })
  }
  override render() {
    return this.state.error ? (
      <Card>
        <h1>This page broke</h1>
        <Note>{this.state.error.message}</Note>
        <button className="button primary" onClick={() => location.reload()}>
          Reload
        </button>
      </Card>
    ) : (
      this.props.children
    )
  }
}

function App() {
  const route = useRoute()
  const name = route.path[0] ?? ''
  const page = PAGES[name]
  useEffect(() => {
    document.title = page?.[1] ? `${page[1]} · Elsewho` : 'Elsewho'
  }, [page, route.href])
  const Page = page?.[0]
  return (
    <Shell>
      <Guard at={route.href}>
        {Page ? (
          <Page
            key={
              ['person', 'post', 'topic', 'community', 'country', 'between', 'search'].includes(
                name,
              )
                ? `${name}/${route.path[1]}`
                : name
            }
          />
        ) : (
          <Card>
            <h1>Page not found</h1>
            <Note>There’s nothing at this address.</Note>
            <a className="button primary" href="#/">
              Go home
            </a>
          </Card>
        )}
      </Guard>
    </Shell>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
