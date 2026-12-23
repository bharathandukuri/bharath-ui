import * as React from "react"
import { FLAT_NAV_ITEMS, type DocRoute } from "./docs/docs-data"
import { DocsLayout } from "./docs/docs-layout"
import { CodeMirrorDocsPage } from "./docs/pages/CodeMirrorDocsPage"
import { ImageEditorDocsPage } from "./docs/pages/ImageEditorDocsPage"
import { InstallationPage } from "./docs/pages/InstallationPage"
import { IntroductionPage } from "./docs/pages/IntroductionPage"
import { MarkdownEditorDocsPage } from "./docs/pages/MarkdownEditorDocsPage"
import { RegistryPage } from "./docs/pages/RegistryPage"

function resolveRoute(pathname: string): DocRoute {
  const normalized = pathname.replace(/\/+$/, "") || "/docs"
  if (normalized === "" || normalized === "/") return "/docs"
  const match = FLAT_NAV_ITEMS.find((item) => item.href === normalized)
  return match ? match.href : "/docs"
}

export function App() {
  const [route, setRoute] = React.useState<DocRoute>(() =>
    resolveRoute(typeof window !== "undefined" ? window.location.pathname : "/docs")
  )

  React.useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname))
    }
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  const navigate = React.useCallback((next: DocRoute) => {
    setRoute(next)
    if (window.location.pathname !== next) {
      window.history.pushState(null, "", next)
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const page = React.useMemo(() => {
    switch (route) {
      case "/docs":
        return <IntroductionPage onNavigate={navigate} />
      case "/docs/installation":
        return <InstallationPage />
      case "/docs/registry":
        return <RegistryPage />
      case "/docs/components/image-editor":
        return <ImageEditorDocsPage />
      case "/docs/components/markdown-editor":
        return <MarkdownEditorDocsPage />
      case "/docs/components/codemirror-editor":
        return <CodeMirrorDocsPage />
    }
  }, [route, navigate])

  return (
    <DocsLayout route={route} onNavigate={navigate}>
      {page}
    </DocsLayout>
  )
}
