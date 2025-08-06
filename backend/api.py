from fastapi import HTTPException, APIRouter
from typing import Sequence
from sqlmodel import select
from database import SessionDep
from models import TaskStatus, Task, TaskCreate, TaskUpdate

router = APIRouter()


@router.get("/tasks/", operation_id="some_specific_id_you_define")
async def root():
    """
    Модуль Tasks.
    """
    return {"message": "Hello World"}

@router.get("/tasks/get-list")
async def get_tasks_list(session: SessionDep) -> Sequence[Task]:
    """
    Получение списка tasks.
    """
    all_tasks = session.exec(select(Task)).all()
    return all_tasks

@router.get("/tasks/{task_id}")
async def get_task(task_id: int, session: SessionDep) -> Task:
    """
    Получение task по id.
    """
    task = session.get(Task, task_id)
    return task

@router.post("/tasks/task-create/")
async def create_task(task: TaskCreate, session: SessionDep) -> Task:
    """
    Добавление task с  name, description, status.
    """
    task_orm = Task.model_validate(task)
    session.add(task_orm)
    session.commit()
    session.refresh(task_orm)
    return task_orm


@router.delete("/tasks/task-delete/{task_id}")
async def delete_task(task_id: int, session: SessionDep):
    print('task_id:', task_id)
    """
    Удаление task по id.
    """
    task = session.get(Task, task_id)
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    session.delete(task)
    session.commit()
    return {"task_deleted": True}


@router.post("/tasks/task-update/")
async def update_task(data: TaskUpdate,  session: SessionDep):
    """
    Обновление поля  status у обьекта task.
    """
    founded_task = session.get(Task, data.id)
    if founded_task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    founded_task.status = data.status
    session.add(founded_task)
    session.commit()
    session.refresh(founded_task)
    return {"task_updated": True}
