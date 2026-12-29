```dockerfile
# Use lightweight Nginx image
FROM nginx:alpine

# Copy main website page
COPY index.html /usr/share/nginx/html/

# Copy CSS files
COPY css/ /usr/share/nginx/html/css/

# Copy JavaScript files
COPY js/ /usr/share/nginx/html/js/

# Copy website images
COPY images/ /usr/share/nginx/html/images/

# Expose HTTP port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
```
