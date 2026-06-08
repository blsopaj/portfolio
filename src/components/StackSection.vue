<script setup>
import { skillGroups } from '../data/portfolio'
</script>

<template>
    <section id="skills" class="section section--alt">
        <div class="container">
            <div v-reveal class="section__head">
                <p class="section__tag">02 — Skills</p>
                <h2 class="section__title">What I work with.</h2>
                <p class="section__sub">
                    The tools I use day-to-day to turn designs into clean, responsive e-commerce frontends.
                </p>
            </div>

            <div class="stack-grid">
                <div v-for="card in skillGroups" :key="card.title" v-reveal class="stack-card">
                    <div class="stack-card__icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path v-for="(d, i) in card.paths" :key="i" :d="d" />
                        </svg>
                    </div>
                    <h3>{{ card.title }}</h3>
                    <ul>
                        <li v-for="item in card.items" :key="item">{{ item }}</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.stack-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.stack-card {
    padding: 32px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    transition: all 0.3s var(--ease);
}
.stack-card:hover {
    background: var(--bg-card-hover);
    border-color: var(--border-hover);
    transform: translateY(-4px);
}

.stack-card__icon {
    width: 44px; height: 44px;
    border-radius: 10px;
    background: rgba(168, 164, 255, 0.1);
    border: 1px solid rgba(168, 164, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--accent);
    margin-bottom: 24px;
}
.stack-card__icon svg { width: 22px; height: 22px; }

.stack-card h3 {
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 16px;
    letter-spacing: -0.01em;
}

.stack-card ul { display: flex; flex-direction: column; gap: 8px; }
.stack-card li {
    font-size: 14px;
    color: var(--text-muted);
    padding-left: 18px;
    position: relative;
}
.stack-card li::before {
    content: '';
    position: absolute;
    left: 0; top: 10px;
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    opacity: 0.6;
}

@media (max-width: 960px) {
    .stack-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
    .stack-grid { grid-template-columns: 1fr; }
    .stack-card { padding: 24px; }
}
</style>
