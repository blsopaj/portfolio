<script setup>
defineProps({
    project: { type: Object, required: true }
})
</script>

<template>
    <article v-reveal class="project" :class="{ 'project--reverse': project.reverse }">
        <div class="project__media">
            <div v-if="project.type === 'dual-image'" class="project__mock project__mock--dual">
                <div class="screen-desktop">
                    <div class="mock-browser__bar">
                        <span></span><span></span><span></span>
                    </div>
                    <img :src="project.imageDesktop" :alt="`${project.title} — desktop`" class="screen-desktop__img" />
                </div>
                <div class="screen-mobile">
                    <img :src="project.imageMobile" :alt="`${project.title} — mobile`" class="screen-mobile__img" />
                </div>
            </div>

            <div v-else-if="project.type === 'single-image'" class="project__mock project__mock--single">
                <div class="mock-browser">
                    <div class="mock-browser__bar"><span></span><span></span><span></span></div>
                    <img :src="project.image" :alt="project.title" class="mock-single__img" />
                </div>
            </div>

            <div v-else-if="project.type === 'frame-code'" class="project__mock project__mock--code">
                <div class="mock-browser mock-browser--dark">
                    <div class="mock-browser__bar">
                        <span></span><span></span><span></span>
                        <div class="mock-url">{{ project.frameLabel }}</div>
                    </div>
                    <div class="mock-browser__content">
                        <pre class="code"><span class="ln">1</span><span class="t-tag">{block</span> <span class="t-attr">name=</span><span class="t-str">"product-card"</span><span class="t-tag">}</span>
<span class="ln">2</span>  <span class="t-tag">{foreach</span> <span class="t-var">$products</span> <span class="t-attr">as</span> <span class="t-var">$p</span><span class="t-tag">}</span>
<span class="ln">3</span>    <span class="t-html">&lt;article class=</span><span class="t-str">"card"</span><span class="t-html">&gt;</span>
<span class="ln">4</span>      <span class="t-html">&lt;img src=</span><span class="t-tag">{</span><span class="t-var">$p.image</span><span class="t-tag">}</span><span class="t-html">&gt;</span>
<span class="ln">5</span>      <span class="t-html">&lt;h3&gt;</span><span class="t-tag">{</span><span class="t-var">$p.name</span><span class="t-tag">}</span><span class="t-html">&lt;/h3&gt;</span>
<span class="ln">6</span>    <span class="t-html">&lt;/article&gt;</span>
<span class="ln">7</span>  <span class="t-tag">{/foreach}</span>
<span class="ln">8</span><span class="t-tag">{/block}</span></pre>
                    </div>
                </div>
            </div>

            <div v-else-if="project.type === 'frame-experiments'" class="project__mock project__mock--experiments">
                <div class="mock-browser">
                    <div class="mock-browser__bar">
                        <span></span><span></span><span></span>
                        <div class="mock-url">{{ project.frameLabel }}</div>
                    </div>
                    <div class="mock-browser__content">
                        <div class="ab">
                            <div class="ab__variant">
                                <div class="ab__head">
                                    <span class="ab__label">VARIANT A</span>
                                    <span class="ab__rate ab__rate--muted">2.8% CVR</span>
                                </div>
                                <div class="ab__bar"><div class="ab__fill" style="width: 56%"></div></div>
                                <div class="ab__steps">
                                    <span class="ab__step ab__step--done"></span>
                                    <span class="ab__step ab__step--done"></span>
                                    <span class="ab__step"></span>
                                    <span class="ab__step"></span>
                                </div>
                            </div>
                            <div class="ab__variant ab__variant--winner">
                                <div class="ab__head">
                                    <span class="ab__label">VARIANT B</span>
                                    <span class="ab__rate">3.4% CVR ✓</span>
                                </div>
                                <div class="ab__bar"><div class="ab__fill ab__fill--win" style="width: 78%"></div></div>
                                <div class="ab__steps">
                                    <span class="ab__step ab__step--done"></span>
                                    <span class="ab__step ab__step--done"></span>
                                    <span class="ab__step ab__step--done"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="project__body">
            <div class="project__meta">
                <span v-for="m in project.meta" :key="m" class="chip">{{ m }}</span>
            </div>
            <h3 class="project__title">{{ project.title }}</h3>
            <p class="project__desc">{{ project.description }}</p>

            <div class="project__tech">
                <span class="project__tech-label">Tech</span>
                <div class="project__tech-list">
                    <span v-for="t in project.tech" :key="t">{{ t }}</span>
                </div>
            </div>

            <div class="project__links">
                <a v-if="project.liveUrl" :href="project.liveUrl" class="project__link" target="_blank" rel="noopener noreferrer">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M15 3h6v6M10 14L21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>
                    </svg>
                    View Live
                </a>
                <a v-if="project.githubUrl" :href="project.githubUrl" class="project__link project__link--ghost" target="_blank" rel="noopener noreferrer">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                    </svg>
                    GitHub
                </a>
            </div>
        </div>
    </article>
</template>

<style scoped>
.project {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 80px;
    align-items: center;
}
.project--reverse .project__media { order: 2; }

.project__media {
    position: relative;
    border-radius: var(--radius-lg);
    overflow: visible;
    transition: transform 0.5s var(--ease-out);
}
.project:hover .project__media { transform: translateY(-4px); }

.project__mock {
    aspect-ratio: 4/3;
    padding: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: visible;
    border-radius: var(--radius-lg);
}

.project__mock--dual        { background: linear-gradient(135deg, #1a1b2e 0%, #2a2042 100%); }
.project__mock--single      { background: linear-gradient(135deg, #1f1a2e 0%, #3a2540 100%); }
.project__mock--code        { background: linear-gradient(135deg, #1a1b2e 0%, #2b1f3a 100%); padding: 24px; }
.project__mock--experiments { background: linear-gradient(135deg, #1e1a2b 0%, #382238 100%); padding: 24px; }

.mock-browser {
    width: 100%;
    background: #fff;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 20px 60px -10px rgba(0,0,0,0.4);
    transform: rotate(-1deg);
    transition: transform 0.5s var(--ease-out);
}
.project:hover .mock-browser,
.project:hover .screen-desktop { transform: rotate(0deg) scale(1.02); }
.mock-browser--dark { background: #12100e; color: #e6e3eb; }

.mock-browser__bar {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 14px;
    background: #f3f1ee;
    border-bottom: 1px solid #e5e1db;
}
.mock-browser--dark .mock-browser__bar { background: #1c1915; border-bottom-color: #2a251f; }
.mock-browser__bar > span {
    width: 10px; height: 10px; border-radius: 50%;
    background: #d8d2c8;
    flex-shrink: 0;
}
.mock-browser--dark .mock-browser__bar > span { background: #3a332a; }

.mock-url {
    margin-left: 12px;
    padding: 3px 12px;
    border-radius: 999px;
    background: rgba(0,0,0,0.05);
    font-family: var(--font-mono);
    font-size: 11px;
    color: #6b6c76;
    flex: 1;
    max-width: 280px;
}
.mock-browser--dark .mock-url {
    background: rgba(255,255,255,0.05);
    color: #9e98a8;
}

.mock-browser__content { padding: 24px; min-height: 240px; }

.project__mock--dual {
    overflow: hidden;
}
.screen-desktop {
    width: 100%;
    background: #fff;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 20px 60px -10px rgba(0,0,0,0.4);
    transform: rotate(-1deg);
    transition: transform 0.5s var(--ease-out);
}
.screen-desktop__img {
    width: 100%;
    height: auto;
    display: block;
    object-fit: cover;
    object-position: top center;
    max-height: 320px;
}
.screen-mobile {
    position: absolute;
    right: 8%;
    bottom: -10%;
    width: 26%;
    aspect-ratio: 9/19;
    background: #12100e;
    border-radius: 18px;
    padding: 6px;
    box-shadow: 0 20px 40px -10px rgba(0,0,0,0.6), 0 0 0 1.5px rgba(255,255,255,0.06);
    transform: rotate(3deg);
    transition: transform 0.5s var(--ease-out);
    z-index: 2;
}
.project:hover .screen-mobile { transform: rotate(0deg) translateY(-4px); }
.screen-mobile__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    border-radius: 12px;
    display: block;
}

.mock-single__img {
    width: 100%;
    height: auto;
    display: block;
    object-fit: contain;
    background: #fff;
    max-height: 320px;
}

.code {
    font-family: var(--font-mono);
    font-size: 12px;
    line-height: 1.7;
    color: #cfc8d8;
    white-space: pre;
    overflow: hidden;
    margin: 0;
}
.ln {
    display: inline-block;
    width: 22px;
    color: #4a4358;
    text-align: right;
    margin-right: 14px;
    user-select: none;
}
.t-tag  { color: #c77dc7; }
.t-attr { color: #a8a4ff; }
.t-var  { color: #f0c674; }
.t-str  { color: #b5e890; }
.t-html { color: #8e88a0; }

.ab {
    display: flex;
    flex-direction: column;
    gap: 18px;
}
.ab__variant {
    padding: 14px 16px;
    background: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
}
.ab__variant--winner {
    background: rgba(168, 164, 255, 0.08);
    border-color: rgba(168, 164, 255, 0.4);
}
.ab__head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}
.ab__label {
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.12em;
    color: #6b6c76;
}
.ab__variant--winner .ab__label { color: #5a4a8a; }
.ab__rate {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
    color: #1a1410;
}
.ab__rate--muted { color: #9a9ba3; }
.ab__bar {
    height: 6px;
    background: #e9ebf0;
    border-radius: 999px;
    overflow: hidden;
    margin-bottom: 10px;
}
.ab__fill {
    height: 100%;
    background: #cdd4e0;
    border-radius: 999px;
}
.ab__fill--win {
    background: linear-gradient(90deg, #a8a4ff, #c77dc7);
}
.ab__steps {
    display: flex;
    gap: 6px;
}
.ab__step {
    flex: 1;
    height: 4px;
    background: #e9ebf0;
    border-radius: 2px;
}
.ab__step--done { background: #a8a4ff; }
.ab__variant--winner .ab__step--done { background: #c77dc7; }

.project__meta { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }

.project__title {
    font-size: clamp(1.5rem, 2.5vw, 2rem);
    font-weight: 600;
    letter-spacing: -0.02em;
    margin-bottom: 16px;
    line-height: 1.15;
}

.project__desc {
    color: var(--text-muted);
    margin-bottom: 28px;
    font-size: 1.05rem;
}

.project__tech {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-top: 24px;
    border-top: 1px solid var(--border);
    margin-bottom: 24px;
}
.project__tech-label {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--text-dim);
    text-transform: uppercase;
    letter-spacing: 0.08em;
}
.project__tech-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}
.project__tech-list span {
    font-size: 13px;
    padding: 5px 12px;
    border-radius: 6px;
    background: rgba(168, 164, 255, 0.08);
    border: 1px solid rgba(168, 164, 255, 0.2);
    color: var(--accent);
    font-family: var(--font-mono);
}

.project__links {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}
.project__link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 500;
    background: var(--accent);
    color: #0b0c0f;
    border: 1px solid var(--accent);
    transition: all 0.2s var(--ease);
}
.project__link:hover {
    background: #bfbcff;
    transform: translateY(-2px);
}
.project__link--ghost {
    background: transparent;
    color: var(--text);
    border-color: var(--border);
}
.project__link--ghost:hover {
    background: var(--bg-card);
    border-color: var(--border-hover);
    transform: translateY(-2px);
}

@media (max-width: 960px) {
    .project { grid-template-columns: 1fr; gap: 32px; }
    .project--reverse .project__media { order: 0; }
    .screen-mobile { width: 22%; right: 6%; bottom: -8%; }
}

@media (max-width: 640px) {
    .project__mock { padding: 20px; }
    .project__mock--code,
    .project__mock--experiments { padding: 16px; }
    .code { font-size: 10px; }
    .ln { width: 18px; margin-right: 10px; }
}
</style>
