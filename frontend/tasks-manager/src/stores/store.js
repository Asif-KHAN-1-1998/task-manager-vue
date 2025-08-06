import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getTasks, deleteTask, updateTask, createTask, getTaskForId } from '@/api.js'

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([])

  const addTasksStore = async () => {
    tasks.value = await getTasks()
  }

  const deleteTaskStore = async (task_id) => {
    console.log(task_id)
    await deleteTask(task_id)
    tasks.value = tasks.value.filter(item => item.id !== task_id)
  }
  const addNewTaskStore = async (task) => {
    const newTask = await createTask(task)
    tasks.value = [...tasks.value, newTask]
  }
  const updateTaskStatus = async (taskId, status) => {
    await updateTask(taskId, status)
    await addTasksStore()
  }

  return { tasks, addTasksStore, deleteTaskStore, addNewTaskStore, updateTaskStatus }
})
