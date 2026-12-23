import Basketball from "./basketball";
import { emailLink } from "./contact";
import { City } from "./village";

export default function Home() {
  return (
    <>
      <h1 className="sr-only">Parth Gujare</h1>
      <p>
        I work on product at <a href="https://ramp.com" target="_blank" rel="noopener noreferrer">Ramp</a>, where I’ve been
        building Ramp Revenue, our internal go-to-market platform. Lately, I’ve
        been spending a lot of time building AI agents for our sales team.
      </p>
      <p>
        Previously, I worked at <a href="https://bain.com" target="_blank" rel="noopener noreferrer">Bain</a> in <City id="atlanta" /> helping
        private equity firms evaluate companies and interned in
        investment banking at <a href="https://jefferies.com" target="_blank" rel="noopener noreferrer">Jefferies</a>.
        I can still use Excel without a mouse.
      </p>
      <p>
        I was born in <City id="mumbai" /> and grew up in <City id="bangalore" />,{" "}
        <City id="cupertino" />, and <City id="austin" />.
        I went to three different high schools and eventually made my way to{" "}
        <a href="https://unc.edu" target="_blank" rel="noopener noreferrer">UNC</a> <City id="chapel-hill" />, where I studied business
        and computer science.
      </p>
      <p>
        I now live in <City id="village" />. I like fashion, movies, Bollywood music, and
        wandering around the West Village in search of good coffee.
      </p>
      <p>
        I love skiing, playing tennis, going to the gym, and running along the
        West Side Highway. I’m a competitive person and take college sports
        pretty seriously. Texas for football, Carolina for basketball.<Basketball />
      </p>
      <p>
        I love meeting people who are obsessed with whatever they’re working on.
        If that’s you, <a href={emailLink}>say hello</a>.
      </p>
    </>
  );
}
