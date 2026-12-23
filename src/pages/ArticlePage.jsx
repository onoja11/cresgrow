import { MetaTags } from '../components/SEO/MetaTags';
import { SectionLabel } from '../components/UI/SectionLabel';
import { articles } from '../data/articles';
import { getRouteSeo } from '../data/seo';

export function ArticlePage({ slug }) {
  const article = articles.find((item) => item.slug === slug);
  const { metadata, structuredData } = getRouteSeo(`/insights/${slug}`);

  if (!article) return null;

  return (
    <>
      <MetaTags {...metadata} structuredData={structuredData} />
      <article className="section article-page">
        <div className="container article-layout">
          <SectionLabel>INSIGHTS</SectionLabel>
          <h1>{article.title}</h1>
          <p className="article-meta">
            {article.author || 'Cresgrow'} · {article.datePublished}
            {article.readingTime ? ` · ${article.readingTime}` : ''}
          </p>
          <div className="article-body">
            {(article.body || []).map((block, index) => (
              <ArticleBlock key={index} block={block} />
            ))}
          </div>
        </div>
      </article>
    </>
  );
}

export function ArticleBlock({ block }) {
  if (block.type === 'h2') return <h2>{block.text}</h2>;
  if (block.type === 'h3') return <h3>{block.text}</h3>;
  if (block.type === 'ul') {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.type === 'quote') return <blockquote>{block.text}</blockquote>;
  return <p>{block.text}</p>;
}