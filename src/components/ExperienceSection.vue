<script setup>
import { experience } from '../data/portfolio'
</script>

<template>
    <section id="experience" class="section section--alt">
        <div class="container">
            <div v-reveal class="section__head">
                <p class="section__tag">04 — Experience</p>
                <h2 class="section__title">Where I've worked.</h2>
            </div>

            <div class="timeline">
                <article v-for="job in experience" :key="job.company + job.period" v-reveal class="job">
                    <div class="job__side">
                        <div class="job__period">{{ job.period }}</div>
                        <div class="job__company">{{ job.company }}</div>
                        <div class="job__location">{{ job.location }}</div>
                    </div>

                    <div class="job__body">
                        <h3 class="job__role">{{ job.role }}</h3>
                        <ul class="job__highlights">
                            <li v-for="item in job.highlights" :key="item">{{ item }}</li>
                        </ul>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>

<style scoped>
.timeline {
    display: flex;
    flex-direction: column;
    gap: 40px;
}

.job {
    display: grid;
    grid-template-columns: 240px 1fr;
    gap: 60px;
    padding: 40px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    transition: all 0.3s var(--ease);
}
.job:hover {
    border-color: var(--border-hover);
    background: var(--bg-card-hover);
}

.job__side {
    position: relative;
    padding-left: 20px;
    border-left: 2px solid var(--accent);
}

.job__period {
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--accent);
    margin-bottom: 10px;
    letter-spacing: 0.02em;
}

.job__company {
    font-size: 1.3rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--text);
    margin-bottom: 4px;
}

.job__location {
    font-size: 14px;
    color: var(--text-dim);
}

.job__role {
    font-size: 1.1rem;
    font-weight: 500;
    color: var(--text-muted);
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--border);
    letter-spacing: -0.005em;
}

.job__highlights {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.job__highlights li {
    font-size: 15px;
    color: var(--text-muted);
    padding-left: 22px;
    position: relative;
    line-height: 1.5;
}
.job__highlights li::before {
    content: '→';
    position: absolute;
    left: 0;
    top: 0;
    color: var(--accent);
    font-weight: 500;
}

@media (max-width: 960px) {
    .job { grid-template-columns: 1fr; gap: 28px; padding: 32px; }
}
@media (max-width: 640px) {
    .job { padding: 24px; }
    .job__highlights li { font-size: 14px; }
}
</style>
