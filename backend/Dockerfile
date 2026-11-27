FROM golang:1.27.3-alpine AS build
WORKDIR /src

# Сначала модули, чтобы слой кэшировался
COPY go.mod go.sum* ./
RUN go mod download

COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/server .

FROM alpine:3
RUN adduser -D -u 10001 app \
 && mkdir -p /app/data \
 && chown app:app /app/data
WORKDIR /app
COPY --from=build /out/server /app/server
USER app
EXPOSE 3000
CMD ["/app/server"]
