<script setup>
import ProjectCard from './ProjectCard.vue'
import { projects } from '../data/portfolio'
</script>

<template>
    <section id="projects" class="section">
        <div class="container">
            <div v-reveal class="section__head">
                <p class="section__tag">03 — Projects</p>
                <h2 class="section__title">Selected projects.</h2>
                <p class="section__sub">
                    A few frontend builds that show how I turn designs into responsive, component-based interfaces.
                </p>
            </div>

            <div class="projects">
                <ProjectCard v-for="p in projects" :key="p.id" :project="p" />
            </div>
        </div>
    </section>
</template>

<style scoped>
.projects {
    display: flex;
    flex-direction: column;
    gap: 120px;
}

@media (max-width: 960px) {
    .projects { gap: 80px; }
}
</style>
