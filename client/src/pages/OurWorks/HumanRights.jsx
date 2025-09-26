import React from 'react'
import SiteLayout from '../../components/layout/SiteLayout'

export default function HumanRights() {
  React.useEffect(() => { document.title = 'Human rights - Our Works - THRCCCC' }, [])
  return (
    <SiteLayout>
      <section className="page-title-section"><div className="container"><div className="page-title-container"><div className="page-title-bar"></div><h1>Human rights</h1></div></div></section>
      <section className="about-page-content"><div className="container"><div className="about-section">
        <p>
          Every person has inherent dignity and value. One of the ways we honour
          this is by acknowledging and respecting human rights. Human rights are
          a set of principles based on equality and fairness. They protect our
          freedom to make choices about our lives, develop our potential, and
          live free from fear, harassment, or discrimination.
        </p>
        <p>
          Human rights can be described as a collection of basic rights and
          freedoms that people around the world agree are essential for a
          dignified life. These include the right to life, the right to a fair
          trial, freedom from torture or cruel treatment, freedom of speech,
          freedom of religion, and the rights to health, education, and a
          decent standard of living.
        </p>
        <p>
          These rights apply to everyone, everywhere – men and women, young and
          old, rich and poor – regardless of background, beliefs, or place of
          residence. This is why human rights are called universal.
        </p>
        <p>
          To live with dignity, all people must enjoy certain freedoms and
          protections. Human rights safeguard individuals from abuses that
          undermine their dignity and ensure they have the opportunities needed
          to reach their full potential, free from discrimination.
        </p>
        <h3>
          Human rights include civil, political, economic, social, cultural, and
          environmental rights, such as:
        </h3>
        <ul>
          <li>The right to freedom of expression</li>
          <li>The right to freedom of religion or conscience</li>
          <li>The right to property</li>
          <li>The right to peaceful assembly</li>
          <li>The right to privacy</li>
          <li>The right to vote</li>
          <li>The right to access clean water and a healthy environment</li>
          <li>The right to work and receive fair wages</li>
          <li>The right to social security</li>
          <li>The right to participate in cultural life</li>
          <li>The right to be free from slavery and forced labour</li>
          <li>The right to personal security and protection from violence</li>
        </ul>
      </div></div></section>
    </SiteLayout>
  )
}
