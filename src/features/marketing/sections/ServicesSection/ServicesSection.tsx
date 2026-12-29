import { Typography } from "@/components/atoms/Typography";
import { Container } from "@/components/layout/Container";
import styles from "./ServicesSection.module.css";

const services = [
  { title: "Product strategy & consulting", description: "Define the right product direction through research, business understanding and a clear technology roadmap.", tone: "peach", art: "strategy" },
  { title: "UI/UX & product design", description: "Create intuitive, accessible digital experiences that connect user needs with business objectives.", tone: "sky", art: "design" },
  { title: "Custom software development", description: "Build reliable, scalable software tailored to your workflows, technical requirements and business objectives.", tone: "lavender", art: "code" },
  { title: "Web & mobile applications", description: "Deliver responsive digital products that provide consistent experiences across browsers, devices and platforms.", tone: "cobalt", art: "responsive" },
  { title: "Cloud & DevOps", description: "Build adaptable infrastructure and reliable delivery workflows that support stable, evolving digital products.", tone: "mint", art: "pipeline" },
  { title: "APIs & automation", description: "Connect your tools, data and workflows through seamless integrations and efficient automation.", tone: "amber", art: "workflow" },
] as const;

function BrowserBar() {
  return <div className={styles.browserBar}><span className={styles.dots}><i /><i /><i /></span><span className={styles.browserLine} /></div>;
}

function ServiceVisual({ art }: { art: (typeof services)[number]["art"] }) {
  if (art === "strategy") return <div className={styles.miniPanel}><div className={styles.miniRow}>⌕ <span>Research & discovery</span><b>✓</b></div><div className={styles.miniRow}>◎ <span>Business objectives</span></div><div className={styles.miniRow}>⚑ <span>Product roadmap</span><em>Active</em></div><div className={styles.miniFooter}>Discover → Define → Plan <b>High priority</b></div></div>;
  if (art === "design") return <div className={styles.designArt}><div className={styles.browser}><BrowserBar /><div className={styles.browserContent}><div><span className={styles.line} /><span className={styles.lineShort} /><span className={styles.smallCta}>Get started</span></div><div className={styles.imageBlock}>◇</div></div><div className={styles.browserTiles}><i /><i /><i /></div></div><div className={styles.floatingPanel}><div className={styles.swatches}><i /><i /><i /><i /></div><strong>Aa <small>Inter</small></strong><span className={styles.tokenButton} /></div></div>;
  if (art === "code") return <div className={styles.codeArt}><div className={styles.editor}><BrowserBar /><div className={styles.codeLines}><span>1&nbsp; <b>async function</b> processData() &#123;</span><span>2&nbsp;&nbsp; <b>const</b> res = <b>await</b> db.save()</span><span>3&nbsp;&nbsp; <b>const</b> out = <b>await</b> db.verify()</span><span>4&nbsp;&nbsp; <b>return</b> out;</span><span>5&nbsp; &#125;</span></div></div><div className={styles.statusPanel}><strong>✓ Build completed</strong><span>All tests passed</span></div></div>;
  if (art === "responsive") return <div className={styles.responsiveArt}><div className={styles.desktop}><BrowserBar /><div className={styles.desktopBody}><div className={styles.desktopSide}><i /><i /><i /><i /></div><div className={styles.desktopMain}><span className={styles.line} /><div className={styles.imageBlock}>◇</div><div className={styles.browserTiles}><i /><i /><i /></div></div></div></div><div className={styles.phone}><div className={styles.notch} /><span className={styles.lineShort} /><div className={styles.imageBlock}>◇</div><span className={styles.line} /><span className={styles.smallCta} /></div></div>;
  if (art === "pipeline") return <div className={styles.pipelineArt}><div className={styles.miniPanel}><strong>Deployment pipeline</strong><div className={styles.miniRow}>◇ <span>Build</span><b>✓</b></div><div className={styles.miniRow}>✓ <span>Test</span><b>✓</b></div><div className={styles.miniRow}>↗ <span>Deploy</span><em>●</em></div></div><div className={styles.statusPanel}><strong>Production environment</strong><span>● Running · Active</span></div></div>;
  return <div className={styles.workflowArt}><div className={styles.miniPanel}><strong>Workflow automation</strong><div className={styles.miniRow}>↯ <span>Trigger — New request</span></div><div className={styles.miniRow}>▣ <span>Action — Sync data</span></div><div className={styles.miniRow}>♧ <span>Notify team</span></div></div><div className={styles.statusPanel}><strong>Workflow enabled</strong><span className={styles.toggle}><i /></span></div></div>;
}

export function ServicesSection() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-heading">
      <Container fullBleedChildren className={styles.inner}>
        <header className={styles.header}>
          <Typography as="h2" id="services-heading" variant="sectionLg" className={styles.heading}>
            One partner for every stage
            <br />
            of your digital journey.
          </Typography>
          <Typography as="p" variant="body" tone="secondary" className={styles.lead}>
            From product strategy and design to engineering and infrastructure, we help businesses
            build, improve and scale digital solutions.
          </Typography>
        </header>
        <div className={styles.grid} data-full-bleed="true">
          {services.map((service) => (
            <article className={styles.card} key={service.title}>
              <div className={styles.content}>
                <Typography as="h3" variant="cardMd">
                  {service.title}
                </Typography>
                <Typography as="p" variant="body" tone="secondary" className={styles.cardCopy}>
                  {service.description}
                </Typography>
              </div>
              <div
                className={`${styles.visual} ${styles[service.tone]}`}
                role="img"
                aria-label={`${service.title} illustration`}
              >
                <div className={styles.art}>
                  <ServiceVisual art={service.art} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
