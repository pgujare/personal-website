import { emailLink } from "../contact";

export const metadata = { title: "Investing", description: "Parth Gujare’s angel investments." };

export default function Investing() {
  return (
    <>
      <h1 className="sr-only">Investing</h1>
      <p>
        If I can ever be helpful with an intro or you just want to jam on
        product, go-to-market, or growth, I’d love to{" "}
        <a href={emailLink}>hear from you</a>.
      </p>
      <p>
        I’m looking to make more angel investments. I get excited about companies
        pushing the limits of what’s technically possible and founders who obsess
        over the little things that make people love a product.
      </p>
      <p>
        If you’re in New York,{" "}
        <a href={`${emailLink}?subject=Coffee%20in%20NYC`}>let’s grab coffee</a>.
      </p>
      <div className="investment">
        <a href="https://pantainsure.com/" target="_blank" rel="noopener noreferrer">Panta</a>
        <span>AI-native commercial insurance brokerage</span>
        <small>YC W26</small>
      </div>
    </>
  );
}
