import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.util.Random;

public class SensorServer {

    public static void main(String[] args) throws IOException {
        // Create HTTP server on port 8080
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);

        // Define context path for API endpoint
        server.createContext("/api/sensors/latest", new SensorHandler());

        server.setExecutor(null); // Default executor
        server.start();
        System.out.println("Server started on http://localhost:8080");
    }

    static class SensorHandler implements HttpHandler {
        private final Random random = new Random();

        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if ("GET".equals(exchange.getRequestMethod())) {
                double temperature = 20 + random.nextDouble() * 50;  // 20°C - 70°C
                double vibration = random.nextDouble() * 5;          // 0 - 5 m/s²
                double humidity = 30 + random.nextDouble() * 50;     // 30% - 80%
                String status;

                if (temperature < 70) {
                    status = "Running";
                } else if (temperature < 90) {
                    status = "Stopped";
                } else {
                    status = "Warning";
                }

                String json = String.format(
                        "{\"temperature\": %.2f, \"vibration\": %.2f, \"humidity\": %.2f, \"status\": \"%s\"}",
                        temperature, vibration, humidity, status
                );

                // Set headers
                exchange.getResponseHeaders().set("Content-Type", "application/json");
                exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");

                // Send response
                byte[] responseBytes = json.getBytes();
                exchange.sendResponseHeaders(200, responseBytes.length);
                OutputStream os = exchange.getResponseBody();
                os.write(responseBytes);
                os.close();
            } else {
                exchange.sendResponseHeaders(405, -1); // Method Not Allowed
            }
        }
    }
}

