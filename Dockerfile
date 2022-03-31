FROM node:16.13.1-alpine
RUN apk add --no-cache autoconf

WORKDIR /usr/src/intulsa-frontend
COPY . /usr/src/intulsa_frontend
RUN npm install

EXPOSE 3000

CMD ["npm", "start"]