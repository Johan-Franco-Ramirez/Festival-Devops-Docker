# 1. Elegir la imagen base de Node.js
FROM node:18-alpine

# 2. Crear y definir el directorio de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiar los archivos de dependencias
COPY package*.json ./

# 4. Instalar las dependencias
RUN npm install

# 5. Copiar el resto del código de la aplicación
COPY . .

# 6. Exponer el puerto en el que corre tu app (por ejemplo, el 3000)
EXPOSE 3000

# 7. Comando para arrancar la aplicación
CMD ["npm", "start"]