import { emailLink } from "../contact";

export const metadata = {
  title: "Questions",
  description: "A running list of things Parth Gujare is curious about.",
};

const questions = [
  {
    title: "What do two AI agents say to each other?",
    note: "Say my agent is buying something from yours. Do they negotiate in English? How does mine tell yours what I care about without giving away how much I’m willing to pay?",
  },
  {
    title: "Could an agent figure out when it’s worth spending money to save me time?",
    note: "Say a nonstop flight would give me two extra hours with friends. I’d love for my agent to spot that option before I even start looking. How would it learn what those two hours are worth to me?",
  },
];

export default function Questions() {
  return (
    <div className="questions">
      <h1 className="sr-only">Questions</h1>
      <p>Some things I’ve been thinking about or want to go deeper on.</p>
      {questions.map(({ title, note }) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{note}</p>
        </section>
      ))}
      <p>
        If you’ve been thinking about any of these or have something I should
        read, <a href={emailLink}>I’d love to hear from you</a>.
      </p>
    </div>
  );
}
