# 1. Elegir una imagen de Nginx ligera
FROM nginx:alpine

# 2. Copiar los archivos del frontend al directorio donde Nginx busca el contenido
COPY . /usr/share/nginx/html

# 3. Exponer el puerto 80
EXPOSE 80

# 4. Arrancar Nginx en primer plano
CMD ["nginx", "-g", "daemon off;"]