from fastapi import APIRouter

from code.http_client import cmc_http_client

router = APIRouter(prefix="/currrencies")


@router.get("/")
async def get_cryptocurrencies():
    return await cmc_http_client.get_listings()


@router.get("/{currency_id}")
async def get_currency(currency_id: int):
    return await cmc_http_client.get_cryptocurrency(currency_id)
