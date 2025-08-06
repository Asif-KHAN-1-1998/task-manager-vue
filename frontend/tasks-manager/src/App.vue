<script setup>
import { computed, onMounted, nextTick } from "vue";
import { useTasksStore } from "@/stores/store.js";
import Header from "@/components/Header.vue";
import CreateTask from "@/components/CreateTask.vue";
import Footer from "@/components/Footer.vue";
import Sortable from "sortablejs";

const store = useTasksStore();

onMounted(async () => {
  await store.addTasksStore();
  await nextTick();

  const columns = [
    { el: document.getElementById("todo"), status: "created" },
    { el: document.getElementById("inProgress"), status: "in_progress" },
    { el: document.getElementById("done"), status: "finished" },
  ];

  columns.forEach(({ el }) => {
    if (!el) return;
    new Sortable(el, {
      group: { name: "kanban" },
      animation: 150,
      ghostClass: "sortable-ghost",
      onEnd: (evt) => {
        const taskId = evt.item.getAttribute("data-id");
        if (!taskId) return;
        const newStatus = {
          todo: "created",
          inProgress: "in_progress",
          done: "finished"
        }[evt.to.id];
        if (newStatus) store.updateTaskStatus(taskId, newStatus);
      }
    });
  });
});

const tasksByStatus = computed(() => ({
  created: store.tasks.filter(t => t.status === "created"),
  in_progress: store.tasks.filter(t => t.status === "in_progress"),
  finished: store.tasks.filter(t => t.status === "finished")
}));
const deleteTask = (task_id) => {
  store.deleteTaskStore(task_id)
}
</script>

<template>
  <div class="app-container">
    <Header class="header" msg="Minimal Kanban" />

    <main class="main-content">
      <CreateTask class="task-creator" />

      <div class="kanban-board">
        <div class="column" v-for="(column, id) in {
          todo: 'К выполнению',
          inProgress: 'В работе',
          done: 'Выполнено'
        }" :key="id" :id="id">
          <h3 class="column-title">{{ column }}</h3>
          <div
            class="task"
            v-for="task in tasksByStatus[id === 'todo' ? 'created' : id === 'inProgress' ? 'in_progress' : 'finished']"
            :key="task.id"
            :data-id="task.id"
          >
            <div class="task-content">{{ task.title }}
            <template v-if="task.description">
              <br> Описание: {{task.description}}
            </template>
            <template v-if="task.status == 'finished'">
              <button class="delete-btn" @click="deleteTask(task.id)" style="color: red">Удалить</button>
            </template>
            </div>
          </div>
        </div>
      </div>
    </main>

    <Footer class="footer" msg="Simple & Clean" />
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  font-family: 'Inter', -apple-system, sans-serif;
  background-color: #f8fafc;
}

.header, .footer {
  padding: 1rem;
  text-align: center;
  background-color: #ffffff;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.main-content {
  flex: 1;
  padding: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.task-creator {
  margin-bottom: 2rem;
}

.kanban-board {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.column {
  background: white;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

.column-title {
  font-size: 1rem;
  font-weight: 600;
  color: #334155;
  margin: 0 0 1rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.task {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 0.75rem;
  margin-bottom: 0.75rem;
  cursor: grab;
  transition: all 0.2s ease;
}

.task:hover {
  background: #f8fafc;
  transform: translateY(-1px);
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.task-content {
  font-size: 0.875rem;
    color: #475569;
    display: flex;
    justify-content: space-between;
}

.sortable-ghost {
  opacity: 0.6;
  background: #f1f5f9;
}
.delete-btn {
  border: none;
  border-radius: 50%;
  color: #94a3b8;
  font-size: 16px;
  cursor: pointer;
  justify-content: right;
  text-align: right;
}

</style>
