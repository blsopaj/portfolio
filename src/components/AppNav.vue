<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile } from '../data/portfolio'

const scrolled = ref(false)
const menuOpen = ref(false)

function onScroll() {
    scrolled.value = window.scrollY > 20
}

function toggleMenu() {
    menuOpen.value = !menuOpen.value
}

function closeMenu() {
    menuOpen.value = false
}

onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
})
</script>

<template>
    <header class="nav" :class="{ scrolled }">
        <div class="nav__inner">
            <a href="#top" class="nav__logo" @click="closeMenu">
                <span class="nav__logo-mark">◆</span>
                <span class="nav__logo-text">{{ profile.logo }}</span>
            </a>

            <nav class="nav__links" :class="{ 'is-open': menuOpen }" aria-label="Primary">
                <a href="#about"      @click="closeMenu">About</a>
                <a href="#skills"     @click="closeMenu">Skills</a>
                <a href="#projects"   @click="closeMenu">Projects</a>
                <a href="#experience" @click="closeMenu">Experience</a>
                <a href="#contact"    @click="closeMenu" class="nav__cta">Contact me →</a>
            </nav>

            <button
                class="nav__menu"
                :class="{ 'is-active': menuOpen }"
                :aria-expanded="menuOpen"
                aria-label="Toggle menu"
                @click="toggleMenu"
            >
                <span></span><span></span><span></span>
            </button>
        </div>
    </header>
</template>

<style scoped>
.nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 50;
    padding: 20px 0;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    background: rgba(11, 12, 15, 0.6);
    border-bottom: 1px solid transparent;
    transition: border-color 0.3s var(--ease), padding 0.3s var(--ease);
}
.nav.scrolled {
    border-bottom-color: var(--border);
    padding: 14px 0;
}

.nav__inner {
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 32px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
}

.nav__logo {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-weight: 700;
    font-size: 17px;
    letter-spacing: -0.01em;
}

.nav__logo-mark {
    color: var(--accent);
    font-size: 14px;
    transform: rotate(12deg);
    transition: transform 0.5s var(--ease-out);
}
.nav__logo:hover .nav__logo-mark { transform: rotate(192deg); }

.nav__links {
    display: flex;
    align-items: center;
    gap: 36px;
    font-size: 14px;
    font-weight: 500;
}
.nav__links a { color: var(--text-muted); transition: color 0.2s var(--ease); }
.nav__links a:hover { color: var(--text); }

.nav__cta {
    padding: 10px 18px;
    border-radius: 999px;
    border: 1px solid var(--border);
    color: var(--text) !important;
}
.nav__cta:hover {
    background: var(--accent);
    color: #0b0c0f !important;
    border-color: var(--accent);
}

.nav__menu { display: none; flex-direction: column; gap: 4px; padding: 8px; }
.nav__menu span {
    width: 22px; height: 2px;
    background: var(--text);
    border-radius: 2px;
    transition: all 0.3s var(--ease);
}
.nav__menu.is-active span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.nav__menu.is-active span:nth-child(2) { opacity: 0; }
.nav__menu.is-active span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

@media (max-width: 960px) {
    .nav__links { gap: 20px; font-size: 13px; }
    .nav__cta { padding: 8px 14px; }
}

@media (max-width: 640px) {
    .nav__menu { display: flex; }
    .nav__links {
        position: absolute;
        top: 100%;
        left: 0; right: 0;
        flex-direction: column;
        align-items: stretch;
        padding: 20px 24px 28px;
        gap: 18px;
        background: rgba(11, 12, 15, 0.96);
        backdrop-filter: blur(16px);
        border-bottom: 1px solid var(--border);
        transform: translateY(-10px);
        opacity: 0;
        pointer-events: none;
        transition: all 0.25s var(--ease);
    }
    .nav__links.is-open {
        transform: translateY(0);
        opacity: 1;
        pointer-events: auto;
    }
    .nav__cta { text-align: center; }
}
</style>
