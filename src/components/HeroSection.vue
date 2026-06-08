<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import LogoMarquee from './LogoMarquee.vue'
import { heroStats, profile } from '../data/portfolio'

const orb1 = ref(null)
const orb2 = ref(null)
let ticking = false

function onMouseMove(e) {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth  - 0.5) * 30
        const y = (e.clientY / window.innerHeight - 0.5) * 30
        if (orb1.value) orb1.value.style.transform = `translate(${x}px, ${y}px)`
        if (orb2.value) orb2.value.style.transform = `translate(${-x}px, ${-y}px)`
        ticking = false
    })
}

onMounted(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('mousemove', onMouseMove)
    }
})
onBeforeUnmount(() => window.removeEventListener('mousemove', onMouseMove))
</script>

<template>
    <section class="hero">
        <div class="hero__bg" aria-hidden="true">
            <div ref="orb1" class="hero__orb hero__orb--1"></div>
            <div ref="orb2" class="hero__orb hero__orb--2"></div>
            <div class="hero__grid"></div>
        </div>

        <div class="container hero__inner">
            <p v-reveal class="eyebrow">
                <span class="pulse"></span> {{ profile.availability }}
            </p>
            <p v-reveal class="hero__name">{{ profile.name }}</p>
            <h1 v-reveal class="hero__title">
                {{ profile.role }}<br />
                <span class="gradient-text">{{ profile.specialty }}</span>
            </h1>
            <p v-reveal class="hero__lead">
                I build and maintain the frontend of a live JTL-Shop storefront — customizing Smarty templates, shipping checkout A/B tests, designing plugin UIs, and keeping rich snippets and Core Web Vitals healthy in production.
            </p>
            <div v-reveal class="hero__actions">
                <a href="#projects" class="btn btn--primary">
                    View Projects
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                </a>
                <a href="#contact" class="btn btn--ghost">Contact Me</a>
            </div>

            <div v-reveal class="hero__stats">
                <div v-for="s in heroStats" :key="s.label" class="stat">
                    <span class="stat__value">{{ s.value }}</span>
                    <span class="stat__label">{{ s.label }}</span>
                </div>
            </div>
        </div>

        <LogoMarquee />
    </section>
</template>

<style scoped>
.hero {
    position: relative;
    min-height: 100vh;
    padding: 160px 0 60px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    overflow: hidden;
}

.hero__bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; }

.hero__grid {
    position: absolute;
    inset: 0;
    background-image:
        linear-gradient(to right, var(--border) 1px, transparent 1px),
        linear-gradient(to bottom, var(--border) 1px, transparent 1px);
    background-size: 64px 64px;
    mask-image: radial-gradient(ellipse at center, black 20%, transparent 75%);
    -webkit-mask-image: radial-gradient(ellipse at center, black 20%, transparent 75%);
    opacity: 0.5;
}

.hero__orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
    opacity: 0.35;
    animation: float 20s infinite ease-in-out;
    transition: transform 0.3s var(--ease-out);
}

.hero__orb--1 {
    width: 500px; height: 500px;
    background: var(--accent);
    top: -10%; left: -10%;
}

.hero__orb--2 {
    width: 600px; height: 600px;
    background: var(--accent-2);
    bottom: -20%; right: -15%;
    animation-delay: -10s;
    opacity: 0.25;
}

@keyframes float {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33%      { transform: translate(60px, -40px) scale(1.05); }
    66%      { transform: translate(-40px, 30px) scale(0.95); }
}

.hero__inner { position: relative; z-index: 1; }

.eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 7px 16px;
    border-radius: 999px;
    background: rgba(168, 164, 255, 0.08);
    border: 1px solid rgba(168, 164, 255, 0.2);
    color: var(--accent);
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 28px;
}

.pulse {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 0 0 rgba(168, 164, 255, 0.7);
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0%   { box-shadow: 0 0 0 0 rgba(168, 164, 255, 0.7); }
    70%  { box-shadow: 0 0 0 10px rgba(168, 164, 255, 0); }
    100% { box-shadow: 0 0 0 0 rgba(168, 164, 255, 0); }
}

.hero__name {
    font-family: var(--font-mono);
    font-size: 15px;
    color: var(--text-muted);
    margin-bottom: 16px;
    letter-spacing: -0.005em;
}

.hero__title {
    font-size: clamp(2.4rem, 6vw, 5rem);
    line-height: 1.02;
    letter-spacing: -0.03em;
    font-weight: 700;
    margin-bottom: 28px;
    max-width: 22ch;
}

.hero__lead {
    font-size: clamp(1.05rem, 1.5vw, 1.25rem);
    color: var(--text-muted);
    max-width: 58ch;
    margin-bottom: 40px;
}

.hero__actions {
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
    margin-bottom: 80px;
}

.hero__stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    padding-top: 40px;
    border-top: 1px solid var(--border);
}

.stat__value {
    display: block;
    font-size: clamp(1.6rem, 3vw, 2.4rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--text);
    line-height: 1;
    margin-bottom: 6px;
}

.stat__label {
    font-size: 13px;
    color: var(--text-dim);
    font-family: var(--font-mono);
}

@media (max-width: 960px) {
    .hero { padding: 130px 0 40px; min-height: auto; }
    .hero__stats { grid-template-columns: repeat(2, 1fr); gap: 28px; }
}

@media (max-width: 640px) {
    .hero__actions { flex-direction: column; align-items: stretch; }
    .hero__actions :deep(.btn) { justify-content: center; }
}
</style>
