from pydantic import BaseModel


class DataQuery(BaseModel):
    question: str