import styles from './DesignSystemPreview.module.css';

const colors = [
  { name: 'Deep Charcoal', value: '#101014', token: '--color-background' },
  { name: 'Dark Graphite', value: '#181820', token: '--color-surface' },
  { name: 'Elevated Card', value: '#20202A', token: '--color-surface-elevated' },
  { name: 'Violet', value: '#8B5CF6', token: '--color-brand-primary' },
  { name: 'Classic Blue', value: '#2563EB', token: '--color-brand-secondary' },
  { name: 'Emerald', value: '#35D07F', token: '--color-brand-accent' },
  { name: 'Soft White', value: '#F4F2F8', token: '--color-text-primary' },
  { name: 'Muted Gray', value: '#A3A1AE', token: '--color-text-secondary' },
  { name: 'Border', value: '#30303B', token: '--color-border' },
];

const typography = [
  { name: 'Display 1', size: '3.75rem', className: 'display' },
  { name: 'Heading 1', size: '3rem', className: 'heading1' },
  { name: 'Heading 2', size: '2.25rem', className: 'heading2' },
  { name: 'Heading 3', size: '1.875rem', className: 'heading3' },
  { name: 'Heading 4', size: '1.5rem', className: 'heading4' },
  { name: 'Body Large', size: '1.125rem', className: 'bodyLarge' },
  { name: 'Body Regular', size: '1rem', className: 'bodyRegular' },
  { name: 'Caption', size: '0.75rem', className: 'caption' },
];

const spaces = [
  { name: 'Space 1', value: '4px', width: '4px' },
  { name: 'Space 2', value: '8px', width: '8px' },
  { name: 'Space 3', value: '12px', width: '12px' },
  { name: 'Space 4', value: '16px', width: '16px' },
  { name: 'Space 6', value: '24px', width: '24px' },
  { name: 'Space 8', value: '32px', width: '32px' },
  { name: 'Space 12', value: '48px', width: '48px' },
  { name: 'Space 16', value: '64px', width: '64px' },
];

export default function DesignSystemPreview() {
  return (
    <main className={styles.preview}>
      <header className={styles.header}>
        <a href="#" className={styles.brand}>
          <span className={styles.brandMark}>E</span>
          <span>ERFAN TECHNOLOGY GROUP</span>
        </a>

        <nav className={styles.navigation} aria-label="Preview navigation">
          <a href="#colors">Colors</a>
          <a href="#typography">Typography</a>
          <a href="#components">Components</a>
          <a href="#layout">Layout</a>
        </nav>

        <span className={styles.previewLabel}>DESIGN SYSTEM / 01</span>
      </header>

      <section className={styles.hero}>
        <span className={styles.eyebrow}>VISUAL FOUNDATION — 2026</span>

        <h1>
          Design beyond
          <span> boundaries.</span>
        </h1>

        <p>A unified visual language for technology, engineering and digital innovation.</p>

        <div className={styles.heroActions}>
          <button className={styles.primaryButton} type="button">
            Primary Button
          </button>
          <button className={styles.outlineButton} type="button">
            Secondary Button
          </button>
        </div>

        <div className={styles.heroDecoration} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className={styles.section} id="colors">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>01 / COLOR SYSTEM</span>
          <h2>Colors that define our identity.</h2>
          <p>A balanced palette built around dark surfaces, violet, classic blue and emerald.</p>
        </div>

        <div className={styles.colorGrid}>
          {colors.map((color) => (
            <article className={styles.colorCard} key={color.name}>
              <div className={styles.colorSwatch} style={{ backgroundColor: color.value }} />
              <div className={styles.colorInfo}>
                <strong>{color.name}</strong>
                <span>{color.value}</span>
                <small>{color.token}</small>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.gradientCard}>
          <span>BRAND GRADIENT EXPLORATION</span>
          <div className={styles.gradientVioletBlue} />
          <div className={styles.gradientBlueEmerald} />
          <div className={styles.gradientFull} />
        </div>
      </section>

      <section className={styles.section} id="typography">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>02 / TYPOGRAPHY</span>
          <h2>Typography with character.</h2>
          <p>Space Grotesk for expressive headings and Inter for readable interface content.</p>
        </div>

        <div className={styles.typeSamples}>
          {typography.map((item) => (
            <div className={styles.typeRow} key={item.name}>
              <div className={styles.typeMeta}>
                <strong>{item.name}</strong>
                <span>{item.size}</span>
              </div>
              <p className={styles[item.className as keyof typeof styles]}>
                Technology for what's next.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="layout">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>03 / SPACING & SHAPES</span>
          <h2>Consistency in every detail.</h2>
          <p>A structured spacing scale and carefully selected corner radiuses.</p>
        </div>

        <div className={styles.spacingSamples}>
          {spaces.map((space) => (
            <div className={styles.spacingRow} key={space.name}>
              <span>{space.name}</span>
              <div className={styles.spacingTrack}>
                <div style={{ width: space.width }} />
              </div>
              <strong>{space.value}</strong>
            </div>
          ))}
        </div>

        <div className={styles.radiusSamples}>
          <div>
            <span className={styles.radiusSm}>Small</span>
            <small>6px</small>
          </div>
          <div>
            <span className={styles.radiusMd}>Medium</span>
            <small>12px</small>
          </div>
          <div>
            <span className={styles.radiusLg}>Large</span>
            <small>16px</small>
          </div>
          <div>
            <span className={styles.radiusXl}>Extra Large</span>
            <small>24px</small>
          </div>
        </div>
      </section>

      <section className={styles.section} id="components">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>04 / UI COMPONENTS</span>
          <h2>Designed to work together.</h2>
          <p>A first look at the components that will be reused throughout the website.</p>
        </div>

        <div className={styles.componentGrid}>
          <article className={styles.componentPanel}>
            <h3>Buttons</h3>
            <div className={styles.buttonSamples}>
              <button className={styles.primaryButton} type="button">
                Primary Action
              </button>
              <button className={styles.secondaryButton} type="button">
                Secondary Action
              </button>
              <button className={styles.outlineButton} type="button">
                Outline Action
              </button>
              <button className={styles.disabledButton} type="button" disabled>
                Disabled
              </button>
            </div>
          </article>

          <article className={styles.componentPanel}>
            <h3>Form Elements</h3>
            <form className={styles.sampleForm}>
              <label htmlFor="preview-email">Email Address</label>
              <input id="preview-email" type="email" placeholder="name@example.com" />

              <label htmlFor="preview-message">Project Description</label>
              <textarea id="preview-message" placeholder="Tell us about your project..." rows={3} />

              <button className={styles.primaryButton} type="button">
                Submit Preview
              </button>
            </form>
          </article>
        </div>

        <div className={styles.projectCard}>
          <div className={styles.projectVisual}>
            <span>CONCEPT PROJECT / 001</span>
            <div className={styles.projectOrb} />
          </div>
          <div className={styles.projectContent}>
            <span className={styles.projectCategory}>SOFTWARE ENGINEERING</span>
            <h3>Digital Experiences</h3>
            <p>Building thoughtful digital products through engineering and design.</p>
            <a href="#layout">
              Explore Project <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>ERFAN TECHNOLOGY GROUP</span>
        <span>DESIGN SYSTEM PREVIEW — NOT FINAL</span>
      </footer>
    </main>
  );
}
