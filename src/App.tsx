import '#app/App.css';

function App() {
    return (
        <main className="brand-showcase">
            <header className="brand-header">
                <span className="brand-mark" aria-hidden="true">
                    🦇
                </span>
                <p className="eyebrow">TELEBAT · BRAND PREVIEW</p>
                <h1>Teleport, thoughtfully.</h1>
                <p className="intro">A first look at Telebat's typography and colors.</p>
            </header>

            <section className="motto-section" aria-labelledby="motto-heading">
                <h2 id="motto-heading">Our motto</h2>
                <div className="motto-grid">
                    {/* English uses Outfit for headings and Lora for the motto text. */}
                    <article className="motto-card" lang="en" dir="ltr">
                        <h3 className="motto-language">English</h3>
                        <p className="motto-copy">Teleport your orders with our Bats 🦇.</p>
                        <p className="font-pairing">Headings: Outfit · Text: Lora</p>
                    </article>

                    {/* Keep the Arabic motto as supplied; lang=ar selects the Arabic typography. */}
                    <article className="motto-card" lang="ar" dir="rtl">
                        <h3 className="motto-language">العربية</h3>
                        <p className="motto-copy">انقل طلباتك آنياََ مع خفافيشنا.🦇</p>
                        {/* This longer sample makes the Arabic body font easier to compare visually. */}
                        <p className="arabic-font-sample" lang="ar" dir="rtl">
                            هذا نصٌّ تجريبي أطول لمعاينة خط ثمانية سنس بوضوح. نستخدمه لقراءة شكل الحروف العربية
                            واتصالها وتناسقها في الكلمات والجمل، من بداية العبارة إلى نهايتها.
                        </p>
                        <p className="font-pairing">العناوين: Lalezar · النص: Thmanyah Sans</p>
                    </article>
                </div>
            </section>

            {/* These swatches map the palette names to the CSS custom properties in index.css. */}
            <section className="palette-section" aria-labelledby="palette-heading">
                <h2 id="palette-heading">Color palette</h2>
                <ul className="palette-grid">
                    <li className="color-token">
                        <span className="color-swatch swatch-primary" aria-hidden="true" />
                        <span>
                            <strong>Brand primary</strong>
                            <code>#7657FF</code>
                        </span>
                    </li>
                    <li className="color-token">
                        <span className="color-swatch swatch-secondary" aria-hidden="true" />
                        <span>
                            <strong>Brand secondary</strong>
                            <code>#22D3EE</code>
                        </span>
                    </li>
                    <li className="color-token">
                        <span className="color-swatch swatch-background" aria-hidden="true" />
                        <span>
                            <strong>Background</strong>
                            <code>#0B1020</code>
                        </span>
                    </li>
                    <li className="color-token">
                        <span className="color-swatch swatch-surface" aria-hidden="true" />
                        <span>
                            <strong>Surface</strong>
                            <code>#111827</code>
                        </span>
                    </li>
                    <li className="color-token">
                        <span className="color-swatch swatch-elevated" aria-hidden="true" />
                        <span>
                            <strong>Elevated surface</strong>
                            <code>#1F2937</code>
                        </span>
                    </li>
                    <li className="color-token">
                        <span className="color-swatch swatch-text-primary" aria-hidden="true" />
                        <span>
                            <strong>Primary text</strong>
                            <code>#F9FAFB</code>
                        </span>
                    </li>
                    <li className="color-token">
                        <span className="color-swatch swatch-text-secondary" aria-hidden="true" />
                        <span>
                            <strong>Secondary text</strong>
                            <code>#9CA3AF</code>
                        </span>
                    </li>
                    <li className="color-token">
                        <span className="color-swatch swatch-border" aria-hidden="true" />
                        <span>
                            <strong>Border</strong>
                            <code>#374151</code>
                        </span>
                    </li>
                    <li className="color-token">
                        <span className="color-swatch swatch-success" aria-hidden="true" />
                        <span>
                            <strong>Success</strong>
                            <code>#16A34A</code>
                        </span>
                    </li>
                    <li className="color-token">
                        <span className="color-swatch swatch-error" aria-hidden="true" />
                        <span>
                            <strong>Error</strong>
                            <code>#DC2626</code>
                        </span>
                    </li>
                    <li className="color-token">
                        <span className="color-swatch swatch-warning" aria-hidden="true" />
                        <span>
                            <strong>Warning</strong>
                            <code>#F59E0B</code>
                        </span>
                    </li>
                </ul>
            </section>
        </main>
    );
}

export default App;
