# React  Vite

## 前端打包


- 项目根目录下建立nginx.conf

```nginx.conf
server {
    listen 80;
    server_name localhost;

    root /usr/share/nginx/html;
    index index.html;

    location /api/ {
        proxy_pass http://demo-backend:8000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

- 修改src/api/request.js

```javascript
baseURL: "http://127.0.0.1:8000"
修改为
baseURL: "/api"
```

因为前端打包后是Nginx负责提供页面。


- 建立.dockerignore

```dockerignore
node_modules
dist
.idea
.git
```

- 建立Dockerfile

```dockerfile
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```
- 生成镜像

```shell
docker build -t demo-frontend:1.0 .
```

- 启动镜像

```shell
docker run -d \
  --name demo-frontend \
  --network some-network \
  -p 80:80 \
  demo-frontend:1.0
```


 - 测试前端最好的办法就是浏览器

```
http://localhost
或者
http://127.0.0.1
```