FROM python:3.12-slim AS builder
WORKDIR /code
COPY Pipfile Pipfile.lock ./
RUN apt-get update && apt-get install -y --no-install-recommends gettext \
    && rm -rf /var/lib/apt/lists/* \
    && pip install --upgrade pip pipenv \
    && pipenv install --system

FROM python:3.12-slim
ENV PYTHONUNBUFFERED=1
WORKDIR /code
COPY --from=builder /usr/local /usr/local
COPY . /code/
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
