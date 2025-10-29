import Link from 'next/link';

const sampleStories = [
  {
    id: 'story-1',
    title: 'As a first-time visitor, I can quickly understand the onboarding steps',
    summary:
      'Highlight the onboarding checklist so users know the critical steps required to activate their workspace.'
  },
  {
    id: 'story-2',
    title: 'As an admin, I can invite teammates via bulk upload',
    summary:
      'Allow admins to attach CSV files of email addresses so they can invite entire teams at once.'
  },
  {
    id: 'story-3',
    title: 'As a product manager, I can export roadmap snapshots for quarterly reviews',
    summary:
      'Provide PDF and image exports for milestone snapshots to accelerate stakeholder communication.'
  }
];

export default function HomePage() {
  return (
    <section className="card-grid">
      <div className="action-bar">
        <Link href="/new-story" className="cta-button">
          <span>Create new story</span>
        </Link>
      </div>

      {sampleStories.map((story) => (
        <article className="story-card" key={story.id}>
          <h2>{story.title}</h2>
          <p>{story.summary}</p>
        </article>
      ))}
    </section>
  );
}
