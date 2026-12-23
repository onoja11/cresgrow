import { MetaTags } from '../components/SEO/MetaTags';
import { SectionLabel } from '../components/UI/SectionLabel';
import { ArticleBlock } from './ArticlePage';
import { caseStudies } from '../data/caseStudies';
import { getRouteSeo } from '../data/seo';

export function CaseStudyPage({ slug }) {
  const study = caseStudies.find((item) => item.slug === slug);
  const { metadata, structuredData } = getRouteSeo(`/case-studies/${slug}`);

  if (!study) return null;

  return (
    <>
      <MetaTags {...metadata} structuredData={structuredData} />
      <article className="section article-page">
        <div className="container article-layout">
          <SectionLabel>CASE STUDY</SectionLabel>
          <h1>{study.title}</h1>
          <p className="article-meta">
            {study.client} · {study.datePublished}
          </p>
          <p className="article-summary">{study.summary}</p>
          {study.results?.length ? (
            <div className="case-results">
              {study.results.map((result) => (
                <div key={result.metric} className="case-result">
                  <strong>{result.value}</strong>
                  <span>{result.metric}</span>
                </div>
              ))}
            </div>
          ) : null}
          <div className="article-body">
            {(study.body || []).map((block, index) => (
              <ArticleBlock key={index} block={block} />
            ))}
          </div>
        </div>
      </article>
    </>
  );
}