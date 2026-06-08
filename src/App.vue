<script setup>
import AppNav from './components/AppNav.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import StackSection from './components/StackSection.vue'
import WorkSection from './components/WorkSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ContactSection from './components/ContactSection.vue'
import AppFooter from './components/AppFooter.vue'
import { onMounted, onBeforeUnmount } from 'vue'

function onAnchorClick(e) {
    const link = e.target.closest('a[href^="#"]')
    if (!link) return
    const id = link.getAttribute('href')
    if (!id || id === '#') return
    const target = document.querySelector(id)
    if (!target) return
    e.preventDefault()
    const top = target.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
}

onMounted(() => document.addEventListener('click', onAnchorClick))
onBeforeUnmount(() => document.removeEventListener('click', onAnchorClick))
</script>

<template>
    <div class="grain" aria-hidden="true"></div>
    <AppNav />
    <main id="top">
        <HeroSection />
        <AboutSection />
        <StackSection />
        <WorkSection />
        <ExperienceSection />
        <ContactSection />
    </main>
    <AppFooter />
</template>
