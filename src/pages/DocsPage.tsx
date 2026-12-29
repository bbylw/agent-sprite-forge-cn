import { DocsLayout } from "../components/docs/DocsLayout";
import { DocArticle } from "../components/docs/DocArticle";
import { DocsHome } from "../components/docs/DocsHome";
import { EDITION, getDoc, getToc } from "../data/docs";
import { usePageMeta } from "../lib/router";
import { NotFound } from "./NotFound";

export function DocsPage({ slug }: { slug: string }) {
  const doc = slug ? getDoc(slug) : undefined;

  usePageMeta(
    doc ? `${doc.title} · 锻造手册` : "锻造手册 · Agent Sprite Forge",
    doc
      ? doc.lede
      : `Agent Sprite Forge ${EDITION} 实操手册：15 篇章节覆盖安装、选型、动作、真像素、地图、可玩场景、路由密钥与提示词库。`,
    slug ? `/docs/${slug}` : "/docs",
  );

  if (slug && !doc) return <NotFound />;

  const toc = doc ? getToc(doc) : [];

  return (
    <DocsLayout doc={doc} toc={toc}>
      {doc ? <DocArticle doc={doc} /> : <DocsHome />}
    </DocsLayout>
  );
}
