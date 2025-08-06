from typing import Optional
from enum import Enum
from sqlmodel import Field, SQLModel



class TaskStatus(str, Enum):
    created = "created"
    in_progress = "in_progress"
    finished = "finished"

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    description: Optional[str]
    status: Optional[TaskStatus] = TaskStatus.created

class TaskCreate(SQLModel):
    title: str
    description: Optional[str]

class TaskUpdate(SQLModel):
    id: int
    status: TaskStatus