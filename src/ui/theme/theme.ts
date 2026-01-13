
export default function initTheme() {
    const themeToggle = document.querySelector<HTMLButtonElement>('#dark-theme')
    if (!themeToggle) {
        return
    }

    const bodyClaslist = document.body.classList
    const savedTeme = localStorage.getItem('theme') || 'light'

    function setTheme(theme: string) {
        localStorage.setItem('theme', theme)
    }

    if (savedTeme === 'dark') {
        bodyClaslist.add('dark-theme')
        themeToggle.textContent = 'Светлая тема'
    }

    themeToggle.addEventListener('click', () => {
        bodyClaslist.toggle('dark-theme')

        if (bodyClaslist.contains('dark-theme')) {
            setTheme('dark')
            themeToggle.textContent = 'Светлая тема'
        } else {
            setTheme('light')
            themeToggle.textContent = 'Темная тема'
        }
    })
}
