import posts from '../../data/blog';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

function Writing() {
  return (
    <section id="writing" className="section writing-section">
      <SectionHeading
        number="03"
        title="writing"
        action={
          <span className="section-note">
            notes, builds & ideas
          </span>
        }
      />

      <div className="writing-list">
        {posts.map((post) => (
          <Reveal key={post.number}>
            <article className="writing-card">
              <div className="writing-index">{post.number}</div>

              <div className="writing-main">
                <div className="writing-meta">
                  <span>{post.date}</span>
                  <div className="writing-tags">
                    {post.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>

                <span className="writing-read">ARTICLE IN PROGRESS →</span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Writing;
