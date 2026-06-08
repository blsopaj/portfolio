<script setup>
import { aboutFacts, aboutTags, aboutParagraphs, profile } from '../data/portfolio'
</script>

<template>
    <section id="about" class="section">
        <div class="container about">
            <div v-reveal class="about__text">
                <p class="section__tag">01 — About me</p>
                <h2 class="section__title">About me.</h2>

                <p v-for="(para, i) in aboutParagraphs" :key="i">{{ para }}</p>

                <div class="about__tags">
                    <span v-for="tag in aboutTags" :key="tag">{{ tag }}</span>
                </div>
            </div>

            <aside v-reveal class="about__card">
                <div class="about__portrait">
                    <img :src="profile.image" :alt="profile.name" class="about__portrait-img" />
                </div>
                <dl class="about__facts">
                    <div v-for="fact in aboutFacts" :key="fact.label">
                        <dt>{{ fact.label }}</dt>
                        <dd>{{ fact.value }}</dd>
                    </div>
                </dl>
            </aside>
        </div>
    </section>
</template>

<style scoped>
.about {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 80px;
    align-items: start;
}

.about__text p {
    color: var(--text-muted);
    margin-bottom: 18px;
    font-size: 1.05rem;
}

.about__tags {
    margin-top: 32px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.about__tags span {
    font-size: 13px;
    padding: 6px 14px;
    border-radius: 999px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    color: var(--text-muted);
    font-family: var(--font-mono);
}

.about__card {
    padding: 32px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    position: sticky;
    top: 100px;
}

.about__portrait {
    aspect-ratio: 1;
    border-radius: var(--radius);
    margin-bottom: 24px;
    overflow: hidden;
    background: var(--bg-alt);
}

.about__portrait-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
}

.about__facts { display: flex; flex-direction: column; gap: 16px; }
.about__facts > div {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding-bottom: 14px;
    border-bottom: 1px solid var(--border);
    font-size: 14px;
}
.about__facts > div:last-child { border-bottom: 0; padding-bottom: 0; }

.about__facts dt {
    color: var(--text-dim);
    font-family: var(--font-mono);
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}
.about__facts dd { color: var(--text); text-align: right; }

@media (max-width: 960px) {
    .about { grid-template-columns: 1fr; gap: 40px; }
    .about__card { position: static; }
}
@media (max-width: 640px) {
    .about__card { padding: 24px; }
}
</style>
