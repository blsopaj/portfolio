<script setup>
import { profile } from '../data/portfolio'
const year = new Date().getFullYear()
</script>

<template>
    <footer class="footer">
        <div class="container footer__inner">
            <div class="footer__left">
                <div class="footer__logo"><span class="mark">◆</span> {{ profile.logo }}</div>
                <p>{{ profile.role }} · {{ profile.specialty }}</p>
            </div>
            <div class="footer__right">
                <p>© {{ year }} {{ profile.name }}</p>
            </div>
        </div>
    </footer>
</template>

<style scoped>
.footer {
    padding: 40px 0;
    border-top: 1px solid var(--border);
    color: var(--text-dim);
    font-size: 13px;
}

.footer__inner {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 32px;
    flex-wrap: wrap;
}

.footer__logo {
    font-weight: 700;
    font-size: 16px;
    color: var(--text);
    margin-bottom: 4px;
}
.footer__logo .mark {
    color: var(--accent);
    display: inline-block;
    transform: rotate(12deg);
    margin-right: 4px;
}

.footer__right { text-align: right; }

@media (max-width: 960px) {
    .footer__inner { flex-direction: column; }
    .footer__right { text-align: left; }
}
</style>
