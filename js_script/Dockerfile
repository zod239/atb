FROM mhart/alpine-node
COPY --from=golang:1.13-alpine /usr/local/go/ /usr/local/go/
RUN apk add --no-cache bash
RUN apk add iptables
ENV PATH="/usr/local/go/bin:${PATH}"

WORKDIR /app
COPY js_script/package*.json ./
 RUN npm install
COPY go_server/ /app/
Add js_script /app
ADD js_script/lib /app/lib
EXPOSE 8080
CMD ["node", "index.js"]
