import { Suspense, lazy } from "react";
import { useRoute, useScrollManager } from "./lib/router";
import { LandingPage } from "./pages/LandingPage";
import { NotFound } from "./pages/NotFound";

const loadDocsPage = () => import("./pages/DocsPage");
const DocsPage = lazy(loadDocsPage);

export function prefetchDocs() {
  void loadDocsPage();
}

export default function App() {
  const route = useRoute();
  useScrollManager(route);

  let page = <LandingPage />;

  if (route.path === "/docs") {
    page = (
      <Suspense
        fallback={
          <div className="page-loading" aria-busy="true">
            加载中…
          </div>
        }
      >
        <DocsPage slug="" />
      </Suspense>
    );
  } else if (route.path.startsWith("/docs/")) {
    let slug = route.path.slice("/docs/".length);
    if (slug.endsWith("/")) slug = slug.slice(0, -1);
    try {
      slug = decodeURIComponent(slug);
    } catch {
      /* keep raw slug for malformed input */
    }
    page =
      slug && !slug.includes("/") ? (
        <Suspense
          fallback={
            <div className="page-loading" aria-busy="true">
              加载中…
            </div>
          }
        >
          <DocsPage slug={slug} />
        </Suspense>
      ) : (
        <NotFound />
      );
  } else if (route.path !== "/") {
    page = <NotFound />;
  }

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const node = document.getElementById("main");
          if (node) {
            node.setAttribute("tabindex", "-1");
            node.focus({ preventScroll: false });
            node.scrollIntoView({ block: "start" });
          }
        }}
      >
        跳到正文
      </a>
      {page}
    </>
  );
}
