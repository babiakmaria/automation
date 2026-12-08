# Версія образу точно збігається з версією @playwright/test у package.json (1.65.1)
FROM mcr.microsoft.com/playwright:v1.65.1-noble

WORKDIR /app

# Спершу лише маніфести залежностей: шар із npm ci кешується,
# доки package.json і package-lock.json не змінюються
COPY package*.json ./
RUN npm ci

COPY . .

# Набір лабораторної № 9 лежить в окремому каталозі репозиторію
WORKDIR /app/qa-automation-lab9

ENV TZ=Europe/Kyiv
ENV CI=true

CMD ["npx", "playwright", "test"]
