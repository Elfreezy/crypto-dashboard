from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from code.router import router
from code.http_client import cmc_http_client


@asynccontextmanager
async def lifespan(app: FastAPI):
    yield
    await cmc_http_client.close_session()


app = FastAPI(lifespan=lifespan)

app.include_router(router=router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
