import { NextPage } from "next"
import { useRouter } from "next/router"
import dashboardRoutes, { DashboardRoute, Roles } from "../../routes"
import { ParsedUrlQuery } from 'querystring'
import { useCallback, useEffect, useMemo } from "react"
import { context } from "../../store"

const Dashboard: NextPage = () => {
  const ctx = context()
  const router = useRouter()

  const currentRole = Roles.ADMIN
  const parentSlug = "/dashboard"
  const routeArr = router.asPath.split('/').filter(path => path)

  const redirectToPage = useCallback((route: DashboardRoute) => {
    router.push(parentSlug + route.url)
  }, [router])

  const leftSidebarRenderer = (routes: Array<DashboardRoute>) => {
    const listItemRenderer = (route: DashboardRoute, index: number) => {
      if(route.isSidebarRendered && route.roles.find(role => role === currentRole)) {
        const isActive = router.asPath.startsWith(parentSlug + route.url)
        return (
          <li key={index}>
            <button
              className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
              onClick={() => redirectToPage(route)}
            >
              {route.title}
            </button>
            {route.childrens && (
              <ul className="ml-3 mt-1 space-y-1 border-l border-slate-200 pl-2">
                {leftSidebarRenderer(route.childrens)}
              </ul>
            )}
          </li>
        )
      }
    }
    return routes.map((route, index) => listItemRenderer(route, index))
  }

  const findSelectedMenu = useCallback(() => {
    let tempMenus: Array<DashboardRoute> = []

    const recursiveFunc = (menus: Array<DashboardRoute>, parentUrl?: string) => {
      menus.forEach(menu => {
        tempMenus.push({
          ...menu,
          parentUrl
        })
        if(menu.childrens && menu.childrens.length > 0) recursiveFunc(menu.childrens, parentSlug + menu.url)
      })
    }
    recursiveFunc(dashboardRoutes)

    tempMenus = tempMenus.sort((a,b)=>{
      if(a>b) return 1
      else return -1
    })

    return tempMenus.find((menu) => {
      const splitUrl = (parentSlug + menu.url)
        .split('/')
        .filter(u => u)
      const isMatch = splitUrl.every((u, index) => {
        if(u.includes(":")) return true
        else return u === routeArr[index]
      })
      
      if(routeArr.length === splitUrl.length && isMatch && menu.roles.find(role => role === currentRole)) return true
      else return false
    })
  }, [routeArr])

  const routeSelected = useMemo(() => findSelectedMenu(), [findSelectedMenu])

  useEffect(() => {
    if(routeSelected) {
      let slug: ParsedUrlQuery = {}

      const selectedArr = (parentSlug + routeSelected.url).split('/').filter(u => u)

      selectedArr.forEach((selected, index) => {
        if(selected.includes(":")) slug = {...slug, [selected.replace(/\:/g,"")]: routeArr[index]}
      })

      ctx.dispatch({
        currentSlug: slug
      })
    }
    else ctx.dispatch({
      currentSlug: undefined
    })
  }, [routeSelected, ctx, routeArr])

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="w-64 border-r border-slate-200 bg-white p-4">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Navigation
        </p>
        <ul className="space-y-1">
          {leftSidebarRenderer(dashboardRoutes)}
        </ul>
      </aside>
      <main className="flex-1 p-6">
        {routeSelected?.component || (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
            404 Not Found!
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard
