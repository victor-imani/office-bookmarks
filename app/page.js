import Bookmark from "@/components/Bookmark";
import { bookmarks } from "@/data/bookmarks";

export default function Home() {
  return (
    <main>
      <div className="intro">
        <h1>&ldquo;Cult of the Office&rdquo; Bookmark Set</h1>
        <p>
          Eight deep-cut quotes, filed and color-coded by employee for your convenience. 
          Styled like an HR memo pad that had an unfortunate one-night stand with a card-catalog label. 
          Click (or tap) any bookmark to flip it over and see which episode it's filed under — 
          Human Resources cannot be held responsible for what you find there.
        </p>
        <div className="steps">
          <div>
            <b>1 · Browse</b>Every card shows its quote up front, just like the
            printed set.
          </div>
          <div>
            <b>2 · Flip</b>Click a card to see the episode it's from on the back.
          </div>
          <div>
            <b>3 · Flip back</b>Click again to return to the quote side.
          </div>
          <div>
            <b>4 · Still printable</b>The original print-ready file still works if you
            want a physical set.
          </div>
        </div>
      </div>

      <div className="grid">
        {bookmarks.map((b, i) => (
          <Bookmark key={b.id} data={b} index={i} />
        ))}
      </div>
    </main>
  );
}
