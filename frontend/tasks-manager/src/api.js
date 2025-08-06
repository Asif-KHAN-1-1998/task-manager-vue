const url = "http://localhost:8000"

export async function getTasks() {
  try {
    const response = await fetch(`${url}/tasks/get-list/`,
      {
        method: "GET",
        headers: {
        "Content-Type": "application/json"
    },
      });

    if (!response.ok) {
      console.error(`Ошибка запроса: ${response.status}`);
    }

    return await response.json();

  } catch (err) {
    console.error("Не удалось получить задачи:", err);
    return [];
  }
}

export async function getTaskForId(task_id) {
  try {
    const response = await fetch(`${url}/tasks/${task_id}/`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        },

      })
    if (!response.ok) {
      console.error(`Ошибка запроса: ${response.status}`)
    }
    return await response.json()
  } catch (err) {
    console.error("Не удалось получить задачу:", err)
  }
}

export async function createTask(newTask) {
  try {
    const response = await fetch(`${url}/tasks/task-create/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newTask)

      })
    if (!response.ok) {
      console.error(`Ошибка запроса: ${response.status}`)
    }
    return await response.json()
  } catch (err) {
    console.error("Не удалось создать задачу:", err)
  }
}

export async function deleteTask(task_id) {
  try {
    const response = await fetch(`${url}/tasks/task-delete/${task_id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },

      })
    if (!response.ok) {
      console.error(`Ошибка запроса: ${response.status}`)
    }
    return await response.json()
  } catch (err) {
    console.error("Не удалось удалить задачу:", err)
  }
}


export async function updateTask(id, status) {
  try {
    const response = await fetch(`${url}/tasks/task-update/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
                  id: id,
                  status: status
              })

      })
    if (!response.ok) {
      console.error(`Ошибка запроса: ${response.status}`)
    }
    return await response.json()
  } catch (err) {
    console.error("Не удалось создать задачу:", err)
  }
}
