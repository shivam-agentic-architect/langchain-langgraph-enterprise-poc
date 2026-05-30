def test_health_endpoint(client):
    """
    Asserts that GET /health responds with 200 and healthy status.
    """
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}
