# frontend/Dockerfile
FROM node:20-alpine

WORKDIR /app

# copiar arquivos de dependências
COPY package*.json ./

RUN npm install

# copiar o restante do código
COPY . .

# CRA precisa ouvir em 0.0.0.0
ENV HOST=0.0.0.0
ENV PORT=3000

EXPOSE 3000

CMD ["npm", "start"]
