# Trabalho Avaliação N3 - Docker e Sistemas Operacionais

## Aluna

Isabelle Cunha

## Disciplina

Sistemas Operacionais

## Descrição do Projeto

Este projeto implementa uma infraestrutura Docker contendo uma aplicação web em Node.js com Express e um banco de dados MySQL.

A aplicação é executada em container Docker, possui porta publicada para acesso externo, utiliza variável de ambiente com o nome da aluna, possui rede Docker dedicada, volume persistente para o banco de dados, limite de memória e execução com usuário não-root.

## Tecnologias utilizadas

- Docker
- Docker Compose
- Node.js
- Express
- MySQL

## Como executar

Para construir e iniciar os containers, execute:

```bash
docker compose up -d --build
