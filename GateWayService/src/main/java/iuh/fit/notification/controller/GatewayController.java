package iuh.fit.notification.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/fallback")
public class GatewayController {

    @GetMapping("/user")
    public ResponseEntity<?> userServiceFallback() {
        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(new ErrorResponse(
                        "Service Unavailable",
                        "User Service is currently unavailable. Please try again later.",
                        HttpStatus.SERVICE_UNAVAILABLE.value()
                ));
    }

    @PostMapping("/user")
    public ResponseEntity<?> userServiceFallbackPost() {
        return userServiceFallback();
    }

    @GetMapping("/movie")
    public ResponseEntity<?> movieServiceFallback() {
        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(new ErrorResponse(
                        "Service Unavailable",
                        "Movie Service is currently unavailable. Please try again later.",
                        HttpStatus.SERVICE_UNAVAILABLE.value()
                ));
    }

    @PostMapping("/movie")
    public ResponseEntity<?> movieServiceFallbackPost() {
        return movieServiceFallback();
    }

    @GetMapping("/booking")
    public ResponseEntity<?> bookingServiceFallback() {
        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(new ErrorResponse(
                        "Service Unavailable",
                        "Booking Service is currently unavailable. Please try again later.",
                        HttpStatus.SERVICE_UNAVAILABLE.value()
                ));
    }

    @PostMapping("/booking")
    public ResponseEntity<?> bookingServiceFallbackPost() {
        return bookingServiceFallback();
    }

    @GetMapping("/payment")
    public ResponseEntity<?> paymentServiceFallback() {
        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(new ErrorResponse(
                        "Service Unavailable",
                        "Payment Service is currently unavailable. Please try again later.",
                        HttpStatus.SERVICE_UNAVAILABLE.value()
                ));
    }

    @PostMapping("/payment")
    public ResponseEntity<?> paymentServiceFallbackPost() {
        return paymentServiceFallback();
    }

    // Inner class for error response
    public static class ErrorResponse {
        private String error;
        private String message;
        private int status;

        public ErrorResponse(String error, String message, int status) {
            this.error = error;
            this.message = message;
            this.status = status;
        }

        public String getError() {
            return error;
        }

        public void setError(String error) {
            this.error = error;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }

        public int getStatus() {
            return status;
        }

        public void setStatus(int status) {
            this.status = status;
        }
    }
}
