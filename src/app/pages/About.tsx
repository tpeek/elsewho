import { useQuery } from '../data'
import { full, PEOPLE } from '../format'
import { randomPerson } from '../shell'
import { Card } from '../ui/people'

export function About() {
  const { data } = useQuery('world', 'world', [])
  return (
    <div className="narrow prose">
      <Card>
        <h1>Nobody here is real</h1>
        <p>
          Elsewho is a social network with {PEOPLE} members, and every one of them is fictional. So
          are their families, their jobs, their posts and the news they talk about. Cities and
          countries have real names; everything said to happen in them is invented. If someone
          resembles a person you know, that’s chance.
        </p>
        <button className="button primary" onClick={() => void randomPerson()}>
          Meet someone
        </button>
      </Card>
      <Card>
        <h2>How can it hold {PEOPLE} people?</h2>
        <p>
          It doesn’t. Each person has a number, and your browser turns that number into a whole life
          by arithmetic: where they were born, who they married, what they posted on a wet Tuesday
          in 2014. The same number gives the same life on every device, every time. When you move
          on, it’s forgotten, because it can always be worked out again.
        </p>
        <p>
          Nothing is fetched from a server and no AI writes the posts. They come from a large
          hand-written phrasebook, chosen to suit each person and what is happening to them that
          day.
        </p>
      </Card>
      <Card>
        <h2>What’s exact and what’s estimated</h2>
        <p>
          The numbers of people and posts are exact. Any post number up to the total can be opened,
          and each post is on its author’s timeline at the same moment. Reactions on a post are
          individual acts by people you can look up.
        </p>
        <p>
          World totals for reactions and comments are estimates: the exact number of posts times an
          average measured from samples. The statistics page marks which is which.
        </p>
      </Card>
      <Card>
        <h2>What it leaves out</h2>
        <p>
          Members don’t die, clocks don’t change for summer time, and everyone’s posts are shown in
          English whatever language they write in. You can look, but not post: you’re the only one
          here who exists.
        </p>
        <p>The people you save are kept in this browser. Nothing about you is sent anywhere.</p>
      </Card>
      {data && (
        <Card>
          <dl className="details">
            <dt>World seed</dt>
            <dd>{data.seed.toString(16)}</dd>
            <dt>Generator version</dt>
            <dd>{data.version}</dd>
            <dt>Population</dt>
            <dd>{full(data.population)}</dd>
            <dt>Runs until</dt>
            <dd>{new Date(data.horizon).getUTCFullYear()}</dd>
          </dl>
        </Card>
      )}
    </div>
  )
}
