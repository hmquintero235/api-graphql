# Usa una versión LTS ligera de Node.js
FROM node:22-alpine

# Establece el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia primero los archivos de dependencias para aprovechar la caché de Docker
COPY package*.json ./

# Instala únicamente las dependencias de producción de forma limpia
RUN npm ci --omit=dev

# Copia el resto del código fuente de tu aplicación
COPY index.js ./

# Documenta el puerto en el que escucha la aplicación
EXPOSE 4000

# Inicia la aplicación directamente con node (evita usar npm start para manejar señales correctamente)
CMD ["npm", "start"]