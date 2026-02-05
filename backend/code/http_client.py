import asyncio
from aiohttp import ClientSession
from async_lru import alru_cache
from code.config import settings

URL = "https://pro-api.coinmarketcap.com/"
# URL = "https://sandbox-api.coinmarketcap.com"


class HTTPClient:
    def __init__(self, base_url: str, api_key: str):
        self._session = ClientSession(
            base_url=base_url,
            headers={
                "Accepts": "application/json",
                "Content-Type": "application/json; charset=utf-8",
                "X-CMC_PRO_API_KEY": api_key,
            },
        )

    async def close_session(self):
        if self._session and not self._session.closed:
            await self._session.close()


class CMCHTTPClient(HTTPClient):
    @alru_cache
    async def get_listings(self):
        async with self._session.get("/v1/cryptocurrency/listings/latest") as resp:
            response = await resp.json()
            return response["data"]
            
    @alru_cache
    async def get_cryptocurrency(self, id: int):
        async with self._session.get(
            "/v2/cryptocurrency/quotes/latest", params={"id": id}
        ) as resp:
            response = await resp.json()
            return response["data"][str(id)]


cmc_http_client = CMCHTTPClient(URL, settings.CMC_API_KEY)


async def main():
    client = CMCHTTPClient(URL, settings.CMC_API_KEY)
    r = await client.get_cryptocurrency(1)
    print(r)


# asyncio.run(main())
