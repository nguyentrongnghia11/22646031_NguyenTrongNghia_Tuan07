package iuh.fit.notification.config;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayConfig {

    /**
     * Optional: Additional gateway configuration can be done here
     * If you prefer to use RouteLocator instead of application.yml
     */
    @Bean
    public RouteLocator routes(RouteLocatorBuilder builder) {
        return builder.routes()
                // Health check endpoint for all services
                .route("health-check", r -> r
                        .path("/health/**")
                        .uri("http://localhost:8080"))
                .build();
    }
}
