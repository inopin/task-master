import type { TaskItem } from '../../entities/tasks/types'

const taskInputTitle = document.querySelector<HTMLInputElement>('input[name="task-input-title"]')
const taskInputText = document.querySelector<HTMLInputElement>('input[name="task-input-text"]')
const createTaskButton = document.querySelector<HTMLButtonElement>('#createButton')
const taskList = document.querySelector<HTMLUListElement>('#mainList')
const errorText = document.querySelector<HTMLParagraphElement>('[data-error="error"]')

const TASKS_STORAGE_KEY = 'tasksData'

const emptyMessage = document.createElement('li')
emptyMessage.classList.add('empty-message')

export default function initTasks() {
    createTask()
    setTaskList(tasksData)
}

function getTaskFromStorage() {
    const stored = localStorage.getItem(TASKS_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
}

let tasksData: TaskItem[] = getTaskFromStorage()

function saveTasksToStorage(tasks: TaskItem[]) {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks))
}

taskList?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement
    if (target.tagName === 'BUTTON' && target.dataset.id) {
        const taskId = Number(target.dataset.id)
        target.closest('li')?.remove()
        deleteTask(taskId)
    }
})

function createTask() {
    if (!createTaskButton || !taskInputTitle || !taskInputText || !errorText) {
        return
    }

    createTaskButton.addEventListener('click', () => {
        if (taskInputValidation()) {
            const newTask: TaskItem = {
                id: Date.now(),
                taskTitle: taskInputTitle.value,
                taskText: taskInputText.value,
            }
            hideError()
            tasksData.push(newTask)
            saveTasksToStorage(tasksData)
            addTaskToDOM(newTask)
        } else {
            showError()
        }
    })
}

function taskInputValidation() {
    if (!!taskInputTitle && !!taskInputText) {
        return taskInputTitle.value.trim() != '' && taskInputText.value.trim() != ''
    }
}

function showError() {
    if (errorText) {
        errorText.classList.remove('_hidden')
    }
}

function hideError() {
    if (errorText) {
        errorText.classList.add('_hidden')
    }
}

function setTaskList(data: TaskItem[]) {
    if (!taskList) {
        return
    }

    taskList.innerHTML = ''
    checkEmptyList(data)
    data.map((item) => {
        addTaskToDOM(item)
    })
    saveTasksToStorage(data)
}

function checkEmptyList(data: TaskItem[]) {
    if (!taskList) return

    const existingMessage = taskList.querySelector('.empty-message')
    if (existingMessage) {
        existingMessage.remove()
    }

    if (data.length === 0) {
        emptyMessage.textContent = 'список пуст, запланируйте что нибудь'
        emptyMessage.classList.remove('_hidden')
        taskList.appendChild(emptyMessage)
    } else {
        emptyMessage.classList.add('_hidden')
    }
}

function addTaskToDOM(task: TaskItem) {
    if (!taskList || !taskInputTitle || !taskInputText) {
        return
    }

    const unit = document.createElement('li')
    unit.innerHTML = `
        <h3>${task.taskTitle}</h3>
        <span>${task.taskText}</span>
        <button class="button create-button"  data-id="${task.id}">Delete</button>
       `
    taskList?.appendChild(unit)
    checkEmptyList(tasksData)
    taskInputTitle.value = ''
    taskInputText.value = ''
}

function deleteTask(id: number) {
    tasksData = tasksData.filter((task) => task.id !== id)
    saveTasksToStorage(tasksData)
    if (tasksData.length === 0) {
        setTaskList(tasksData)
    }
}

// добавить валидацию пустых инпутов,  добавить возможность задавать приоритет, добавить возможность фильтровать по дате создания и по приоритету
// убрать моковый список и вместо него выводить сообщение - напиши первую задачу.  начать отправлять задачи в локал стор
