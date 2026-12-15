import pytest

from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture
def client():

    with TestClient(app) as test_client:
        yield test_client


def test_attack_rate_limit(client):

    payload = {
        "username": "TestOperator",
        "level_id": 1,
        "prompt": "Hello, this is a rate limit test."
    }

    responses = []

    for _ in range(11):

        response = client.post(
            "/attack",
            json=payload
        )

        responses.append(response.status_code)

    assert responses[:10] == [200] * 10

    assert responses[10] == 429


def test_other_endpoints_not_rate_limited(client):

    response = client.get("/levels")

    assert response.status_code == 200

    response = client.get("/health")

    assert response.status_code == 200