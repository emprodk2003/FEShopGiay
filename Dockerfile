FROM node:18-alpine as build

WORKDIR /app
COPY package*.json /app/

RUN npm install
COPY . /app

RUN npm run build --prod

FROM nginx:alpine
COPY nginx.conf  /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist/s1viafb/browser /usr/share/nginx/html