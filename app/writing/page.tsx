export const metadata = {
  title: "Writing & Talks",
  description: "Writing, talks and conversations by Parth Gujare.",
};

export default function Writing() {
  return (
    <div className="writing">
      <h1 className="sr-only">Writing &amp; Talks</h1>
      <section>
        <h2>Writing</h2>
        <p>Coming soon.</p>
      </section>
      <section>
        <h2>Talks &amp; conversations</h2>
        <ul>
          <li>
            <a href="https://deepline.com/blog/ramp-revenue-ai-agents-expansion-outreach" target="_blank" rel="noopener noreferrer">
              Who gets to contact a Ramp customer next?
            </a>
            <p>Deepline · Lightning talk recap · Dec 2026</p>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=-mVPsYn50Qk" target="_blank" rel="noopener noreferrer">
              Building AI GTM systems: centralized vs decentralized
            </a>
            <p>The Signal · Panel with Kyle Norton and Tim Geisenheimer</p>
          </li>
        </ul>
      </section>
    </div>
  );
}
