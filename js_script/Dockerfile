FROM mhart/alpine-node
COPY --from=golang:1.13-alpine /usr/local/go/ /usr/local/go/
RUN apk add --no-cache bash
RUN apk add iptables
ENV PATH="/usr/local/go/bin:${PATH}"

WORKDIR /app
COPY /package*.json ./
 RUN npm install
COPY ./go_server/ /app/
Add . /app
ADD ./lib /app/lib
EXPOSE 8080
EXPOSE 8081
CMD ["node", "index.js"]
