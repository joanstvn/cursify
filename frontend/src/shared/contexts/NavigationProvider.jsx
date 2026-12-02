import { useCallback, useEffect, useMemo, useState } from 'react'
import { NavigationContext } from '../contexts/NavigationContext'
import { ROUTES, ROUTE_LIST } from '../constants/routes'

const getRouteFromHash = () => {
  const hashRoute = window.location.hash.replace(/^#\/?/, '')
  return ROUTE_LIST.includes(hashRoute) ? hashRoute : ROUTES.LANDING
}

export const NavigationProvider = ({ children }) => {
  const [route, setRoute] = useState(getRouteFromHash)

  useEffect(() => {
    const handleHashChange = () => setRoute(getRouteFromHash())

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigate = useCallback((nextRoute) => {
    if (!ROUTE_LIST.includes(nextRoute)) return

    if (window.location.hash !== `#/${nextRoute}`) {
      window.location.hash = `/${nextRoute}`
    }

    setRoute(nextRoute)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const value = useMemo(() => ({ route, navigate }), [route, navigate])

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  )
}
