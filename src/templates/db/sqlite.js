export function getSqliteConnectorFile() {
  return `import os
from collections.abc import AsyncGenerator
from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)


def get_database_url() -> str:
    url = os.getenv("DATABASE_URL", "sqlite+aiosqlite:///./ivlabs.db").strip()
    if url.startswith("sqlite:///") and "+aiosqlite" not in url:
        url = url.replace("sqlite:///", "sqlite+aiosqlite:///", 1)
    return url


def create_db_engine(database_url: str | None = None) -> AsyncEngine:
    url = database_url or get_database_url()
    return create_async_engine(
        url,
        echo=False,
        future=True,
        connect_args={"check_same_thread": False},
    )


engine: AsyncEngine = create_db_engine()
SessionLocal: async_sessionmaker[AsyncSession] = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autoflush=False,
)


async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    async with SessionLocal() as session:
        yield session
`;
}