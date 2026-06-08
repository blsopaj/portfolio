const SYM = Symbol('reveal-observer')

export default {
    mounted(el) {
        el.classList.add('reveal')
        if (!('IntersectionObserver' in window)) {
            el.classList.add('is-visible')
            return
        }
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        el.classList.add('is-visible')
                        io.unobserve(el)
                    }
                })
            },
            { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
        )
        io.observe(el)
        el[SYM] = io
    },
    unmounted(el) {
        el[SYM]?.disconnect()
    }
}
