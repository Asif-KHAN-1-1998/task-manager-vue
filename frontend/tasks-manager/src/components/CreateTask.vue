<script setup>
import { ref } from 'vue'
import {useTasksStore} from "@/stores/store.js";

const store = useTasksStore()

const title = ref('')
const description = ref('')
const error = ref(null)
const success = ref(false)

const submitTask = async () => {
  error.value = null
  success.value = false

  if (!title.value.trim()) {
    error.value = 'Название задачи обязательно'
    return
  }

  const taskData = {
    title: title.value,
    description: description.value || '',
  }

  try {
    await store.addNewTaskStore(taskData)
    title.value = ''
    description.value = ''
    success.value = true
  } catch (err) {
    error.value = 'Не удалось создать задачу'
    console.error(err)
  }
}
</script>

<template>
    <form @submit.prevent="submitTask">
      <div class="form-group">
        <input id="title" v-model="title" type="text" placeholder="Введите название задачи" />
      </div>
      <div class="form-group">
        <textarea id="description" v-model="description" placeholder="Введите описание (необязательно)" />
      </div>

      <button type="submit">Создать задачу</button>
      <div class="info">
        <p v-if="success" class="success-message">Задача успешно создана!</p>
        <p v-if="error" class="error-message">{{ error }}</p>
      </div>
    </form>


</template>

<style scoped>

.form-group {
  margin-bottom: 1rem;
}

input,
textarea {
  width: 100%;
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid #ccc;
  font-size: 1rem;
  justify-content: center;
}

button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  border-radius: 4px;
  cursor: pointer;
  justify-content: center;
}

.success-message {
  color: green;
  margin-top: 1rem;
}

.error-message {
  color: red;
  margin-top: 1rem;
}
.info {
  width: 100%;
  height: 2rem;
}
</style>
