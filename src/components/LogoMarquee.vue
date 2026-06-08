<script setup>
import { marqueeItems } from '../data/portfolio'

const loop = [...marqueeItems, ...marqueeItems]
</script>

<template>
    <div class="marquee" aria-hidden="true">
        <div class="marquee__track">
            <template v-for="(item, i) in loop" :key="i">
                <span>{{ item }}</span>
                <span class="diamond">◆</span>
            </template>
        </div>
    </div>
</template>

<style scoped>
.marquee {
    position: relative;
    z-index: 1;
    margin-top: 80px;
    overflow: hidden;
    padding: 20px 0;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
}

.marquee__track {
    display: flex;
    gap: 48px;
    white-space: nowrap;
    animation: scroll 40s linear infinite;
    font-size: 15px;
    font-weight: 500;
    color: var(--text-dim);
    font-family: var(--font-mono);
}

.diamond { color: var(--accent); }

@keyframes scroll {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
}
</style>
