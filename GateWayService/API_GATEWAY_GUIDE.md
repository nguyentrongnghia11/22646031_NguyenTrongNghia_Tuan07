# API Gateway Configuration Guide

## Tổng quan

Dự án này đã được cấu hình như một **API Gateway** để định tuyến requests đến các microservices khác nhau.

## Cấu trúc Services

| Service | Port  | URL Base |
|---------|-------|----------|
| User    | 8081  | http://192.168.2.2:8081 |
| Movie   | 8082  | http://192.168.2.3:8082 |
| Booking | 8083  | http://192.168.2.4:8083 |
| Payment | 8084  | http://192.168.2.5:8084 |

## API Gateway Port

API Gateway chạy trên cổng **8080**

## Routing Rules

API Gateway sẽ định tuyến requests dựa trên path:

### 1. User Service
```
GET  http://localhost:8080/api/users/**  →  http://192.168.2.2:8081/api/users/**
GET  http://localhost:8080/users/**       →  http://192.168.2.2:8081/users/**
```

### 2. Movie Service
```
GET  http://localhost:8080/api/movies/**  →  http://192.168.2.3:8082/api/movies/**
GET  http://localhost:8080/movies/**      →  http://192.168.2.3:8082/movies/**
```

### 3. Booking Service
```
GET  http://localhost:8080/api/bookings/**  →  http://192.168.2.4:8083/api/bookings/**
GET  http://localhost:8080/bookings/**      →  http://192.168.2.4:8083/bookings/**
```

### 4. Payment Service
```
GET  http://localhost:8080/api/payments/**  →  http://192.168.2.5:8084/api/payments/**
GET  http://localhost:8080/payments/**      →  http://192.168.2.5:8084/payments/**
```

## Các tính năng được hỗ trợ

### 1. **Circuit Breaker (Resilience4j)**
- Tự động ngắt kết nối khi service không hoạt động
- Tự động phục hồi khi service quay lại hoạt động
- Fallback endpoints khi service bị lỗi

### 2. **Retry Mechanism**
- Tự động thử lại request tối đa 3 lần nếu thất bại
- Delay 1 giây giữa các lần thử

### 3. **Timeout Protection**
- Timeout tối đa 2 giây cho mỗi request

### 4. **CORS Support**
- Hỗ trợ cross-origin requests từ tất cả các domain
- Các HTTP methods được hỗ trợ: GET, POST, PUT, DELETE, PATCH, OPTIONS

### 5. **Health Check Endpoints**
Kiểm tra trạng thái services:

```
GET http://localhost:8080/actuator/health
GET http://localhost:8080/actuator/circuitbreakers
GET http://localhost:8080/actuator/retries
GET http://localhost:8080/actuator/timelimiters
```

## Cấu hình Circuit Breaker

Mặc định:
- **Sliding Window Size**: 10 requests
- **Minimum Calls**: 5 (tối thiểu 5 requests trước khi tính toán failure rate)
- **Failure Rate Threshold**: 50% (ngắt kết nối khi failure rate > 50%)
- **Wait Duration**: 10 giây (thời gian chờ trước khi thử lại sau khi mở)

## Fallback Responses

Khi service không khả dụng, API Gateway sẽ trả về:

```json
{
  "error": "Service Unavailable",
  "message": "User Service is currently unavailable. Please try again later.",
  "status": 503
}
```

## Example Requests

### Request User Service
```bash
curl -X GET http://localhost:8080/api/users/1 \
  -H "Content-Type: application/json"
```

### Request Movie Service
```bash
curl -X GET http://localhost:8080/api/movies \
  -H "Content-Type: application/json"
```

### Request Booking Service
```bash
curl -X POST http://localhost:8080/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"userId": 1, "movieId": 1}'
```

### Request Payment Service
```bash
curl -X POST http://localhost:8080/api/payments \
  -H "Content-Type: application/json" \
  -d '{"amount": 100, "currency": "VND"}'
```

## Logging

Các log levels được cấu hình:
- `org.springframework.cloud.gateway: DEBUG` - Gateway routing logs
- `io.github.resilience4j: DEBUG` - Circuit breaker logs
- `org.springframework.http.server.reactive: DEBUG` - HTTP server logs

## Cấu hình IPs

Nếu muốn thay đổi IP của các services, chỉnh sửa file `application.yml`:

```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: user-service
          uri: http://192.168.2.2:8081  # Thay đổi IP ở đây
```

## Troubleshooting

### Service không thể kết nối
1. Kiểm tra xem service có chạy không
2. Kiểm tra IP và port có chính xác không
3. Kiểm tra firewall settings

### Circuit Breaker mở
1. Kiểm tra trạng thái service: `GET http://localhost:8080/actuator/health`
2. Chờ 10 giây để gateway thử lại
3. Hoặc restart service bị lỗi

### CORS Issues
- CORS đã được cấu hình hỗ trợ mọi domain
- Nếu vẫn có lỗi, kiểm tra phía client headers

## Dependencies

Đã thêm các dependencies cần thiết:
- `spring-cloud-starter-gateway` - API Gateway
- `spring-cloud-starter-circuitbreaker-resilience4j` - Circuit Breaker
- `spring-boot-starter-actuator` - Health checks và monitoring

## Chạy Application

```bash
./gradlew bootRun
```

Gateway sẽ chạy trên `http://localhost:8080`
