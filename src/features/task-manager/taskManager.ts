import type { TaskItem } from '../../entities/tasks/types'

const taskInputTitle = document.querySelector<HTMLInputElement>('input[name="task-input-title"]')
const taskInputText = document.querySelector<HTMLInputElement>('input[name="task-input-text"]')
const createTaskButton = document.querySelector<HTMLButtonElement>('#createButton')
const taskList = document.querySelector<HTMLUListElement>('#mainList')

let tasksData: TaskItem[] = [
    {
        id: 1,
        taskTitle: 'Задача 1',
        taskText: 'Создать макет главной страницы',
    },
    {
        id: 2,
        taskTitle: 'Задача 2',
        taskText: 'Реализовать авторизацию пользователя',
    },
    {
        id: 3,
        taskTitle: 'Задача 3',
        taskText: 'Написать тесты для API',
    },
]

export default function initTasks() {
    createTask()
    setTaskList(tasksData)
}

taskList?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement
    if (target.tagName === 'BUTTON' && target.dataset.id) {
        console.log(target.dataset.id, target.tagName === 'BUTTON')
        const taskId = Number(target.dataset.id)
        target.closest('li')?.remove()
        deleteTask(taskId)
    }
})

function createTask() {
    if (!createTaskButton || !taskInputTitle || !taskInputText) {
        return
    }

    createTaskButton?.addEventListener('click', () => {
        const newTask: TaskItem = {
            id: Date.now(),
            taskTitle: taskInputTitle.value,
            taskText: taskInputText.value,
        }
        tasksData.push(newTask)

        addTaskToDOM(newTask)
    })
}

function setTaskList(data: TaskItem[]) {
    if (!taskList) {
        return
    }
    taskList!.innerHTML = ''
    data.map((item) => {
        addTaskToDOM(item)
        console.log(item.id)
    })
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
    taskInputTitle.value = ''
    taskInputText.value = ''
}

function deleteTask(id: number) {
    tasksData = tasksData.filter((task) => task.id !== id)
    console.log(tasksData)
}

// добавить валидацию пустых инпутов, добавить логику удаления задач, добавить возможность задавать приоритет, добавить возможность фильтровать по дате создания и по приоритету
// убрать моковый список и вместо него выводить сообщение - напиши первую задачу.  начать отправлять задачи в локал стор
