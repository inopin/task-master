import initTasks from './features/task-manager/taskManager'
import initTheme from './ui/theme/theme'

console.log('ts scripts ready')
document.addEventListener('DOMContentLoaded', initMain)

function initMain() {
    initTheme()
    initTasks()
}
