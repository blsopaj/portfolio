<script setup>
import { contactLinks } from '../data/portfolio'
</script>

<template>
    <section id="contact" class="section contact-section">
        <div class="container">
            <div v-reveal class="contact">
                <p class="section__tag">05 — Contact</p>
                <h2 class="contact__title">Let's get in touch.</h2>
                <p class="contact__lead">
                    Open to frontend roles in Germany or remote. Feel free to reach out — I'll reply as soon as I can.
                </p>

                <div class="contact__grid">
                    <a
                        v-for="link in contactLinks"
                        :key="link.label"
                        :href="link.href"
                        :target="link.href.startsWith('mailto:') ? undefined : '_blank'"
                        :rel="link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
                        class="contact-card"
                    >
                        <div class="contact-card__label">{{ link.label }}</div>
                        <div class="contact-card__value">{{ link.value }}</div>
                        <span class="contact-card__arrow" aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.contact-section {
    padding: 120px 0 100px;
    position: relative;
    overflow: hidden;
}
.contact-section::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center top, rgba(168, 164, 255, 0.08) 0%, transparent 60%);
    pointer-events: none;
}

.contact {
    text-align: center;
    max-width: 900px;
    margin: 0 auto;
    position: relative;
}

.contact .section__tag { display: inline-block; }

.contact__title {
    font-size: clamp(2.4rem, 6vw, 4.5rem);
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.03em;
    margin-bottom: 20px;
}

.contact__lead {
    font-size: 1.15rem;
    color: var(--text-muted);
    max-width: 55ch;
    margin: 0 auto 48px;
}

.contact__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    max-width: 820px;
    margin: 0 auto;
}

.contact-card {
    padding: 28px 56px 28px 28px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
    gap: 8px;
    position: relative;
    transition: all 0.25s var(--ease);
}
.contact-card:hover {
    border-color: var(--accent);
    background: var(--bg-card-hover);
    transform: translateY(-3px);
}

.contact-card__label {
    font-size: 12px;
    font-family: var(--font-mono);
    color: var(--text-dim);
    text-transform: uppercase;
    letter-spacing: 0.08em;
}

.contact-card__value {
    font-size: 1.05rem;
    font-weight: 500;
    color: var(--text);
    overflow-wrap: anywhere;
}

.contact-card__arrow {
    position: absolute;
    right: 24px; top: 50%;
    transform: translateY(-50%);
    color: var(--accent);
    font-size: 1.5rem;
    transition: transform 0.25s var(--ease);
}
.contact-card:hover .contact-card__arrow {
    transform: translateY(-50%) translateX(6px);
}

@media (max-width: 960px) {
    .contact__grid { grid-template-columns: 1fr; max-width: 520px; }
}
@media (max-width: 640px) {
    .contact-card { padding: 20px 44px 20px 20px; }
    .contact-card__arrow { right: 18px; }
}
</style>
