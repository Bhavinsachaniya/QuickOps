import Link from "next/link";
import { homepageServices, type ServiceArt } from "@/features/services/data/services";
import styles from "./ServicesSection.module.css";

function BrowserBar() {
  return (
    <div className={styles.browserBar}>
      <span className={styles.dots}>
        <i />
        <i />
        <i />
      </span>
      <span className={styles.browserLine} />
    </div>
  );
}

function ServiceVisual({ art }: { art: ServiceArt }) {
  if (art === "strategy") {
    return (
      <div className={styles.miniPanel}>
        <div className={styles.miniRow}>
          ⌕ <span>Research &amp; discovery</span>
          <b>✓</b>
        </div>
        <div className={styles.miniRow}>
          ◎ <span>Business objectives</span>
        </div>
        <div className={styles.miniRow}>
          ⚑ <span>Product roadmap</span>
          <em>Active</em>
        </div>
        <div className={styles.miniFooter}>
          Discover → Define → Plan <b>High priority</b>
        </div>
      </div>
    );
  }
  if (art === "design") {
    return (
      <div className={styles.designArt}>
        <div className={styles.browser}>
          <BrowserBar />
          <div className={styles.browserContent}>
            <div>
              <span className={styles.line} />
              <span className={styles.lineShort} />
              <span className={styles.smallCta}>Get started</span>
            </div>
            <div className={styles.imageBlock}>◇</div>
          </div>
          <div className={styles.browserTiles}>
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className={styles.floatingPanel}>
          <div className={styles.swatches}>
            <i />
            <i />
            <i />
            <i />
          </div>
          <strong>
            Aa <small>Inter</small>
          </strong>
          <span className={styles.tokenButton} />
        </div>
      </div>
    );
  }
  if (art === "code") {
    return (
      <div className={styles.codeArt}>
        <div className={styles.editor}>
          <BrowserBar />
          <div className={styles.codeLines}>
            <span>
              1&nbsp; <b>async function</b> processData() &#123;
            </span>
            <span>
              2&nbsp;&nbsp; <b>const</b> res = <b>await</b> db.save()
            </span>
            <span>
              3&nbsp;&nbsp; <b>const</b> out = <b>await</b> db.verify()
            </span>
            <span>
              4&nbsp;&nbsp; <b>return</b> out;
            </span>
            <span>5&nbsp; &#125;</span>
          </div>
        </div>
        <div className={styles.statusPanel}>
          <strong>✓ Build completed</strong>
          <span>All tests passed</span>
        </div>
      </div>
    );
  }
  if (art === "responsive") {
    return (
      <div className={styles.responsiveArt}>
        <div className={styles.desktop}>
          <BrowserBar />
          <div className={styles.desktopBody}>
            <div className={styles.desktopSide}>
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className={styles.desktopMain}>
              <span className={styles.line} />
              <div className={styles.imageBlock}>◇</div>
              <div className={styles.browserTiles}>
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.phone}>
          <div className={styles.notch} />
          <span className={styles.lineShort} />
          <div className={styles.imageBlock}>◇</div>
          <span className={styles.line} />
          <span className={styles.smallCta} />
        </div>
      </div>
    );
  }
  if (art === "pipeline") {
    return (
      <div className={styles.pipelineArt}>
        <div className={styles.miniPanel}>
          <strong>Deployment pipeline</strong>
          <div className={styles.miniRow}>
            ◇ <span>Build</span>
            <b>✓</b>
          </div>
          <div className={styles.miniRow}>
            ✓ <span>Test</span>
            <b>✓</b>
          </div>
          <div className={styles.miniRow}>
            ↗ <span>Deploy</span>
            <em>●</em>
          </div>
        </div>
        <div className={styles.statusPanel}>
          <strong>Production environment</strong>
          <span>● Running · Active</span>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.workflowArt}>
      <div className={styles.miniPanel}>
        <strong>Workflow automation</strong>
        <div className={styles.miniRow}>
          ↯ <span>Trigger — New request</span>
        </div>
        <div className={styles.miniRow}>
          ▣ <span>Action — Sync data</span>
        </div>
        <div className={styles.miniRow}>
          ♧ <span>Notify team</span>
        </div>
      </div>
      <div className={styles.statusPanel}>
        <strong>Workflow enabled</strong>
        <span className={styles.toggle}>
          <i />
        </span>
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-heading">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="services-heading">
            One partner for every stage
            <br />
            of your digital journey.
          </h2>
          <p>
            From product strategy and design to engineering and infrastructure, we help businesses
            build, improve and scale digital solutions.
          </p>
        </header>
        <div className={styles.grid}>
          {homepageServices.map((service) => (
            <article className={styles.card} key={service.slug}>
              <div className={styles.content}>
                <h3>
                  <Link href={`/services/${service.slug}`}>{service.featuredOnHome.title}</Link>
                </h3>
                <p>{service.featuredOnHome.description}</p>
              </div>
              <Link
                href={`/services/${service.slug}`}
                className={`${styles.visual} ${styles[service.featuredOnHome.tone]}`}
                aria-label={`Explore ${service.featuredOnHome.title}`}
              >
                <div className={styles.art}>
                  <ServiceVisual art={service.featuredOnHome.art} />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
