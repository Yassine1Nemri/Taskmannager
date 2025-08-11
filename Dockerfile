FROM openjdk:21-jdk-slim

# Install Maven
RUN apt-get update && apt-get install -y maven

WORKDIR /app

# Copy source code and pom
COPY . .

# Build app
RUN mvn clean package -DskipTests

# Expose port
EXPOSE 8081

# Run the built jar (update the name if different)
CMD ["java", "-jar", "target/task-management-app-0.0.1-SNAPSHOT.jar"]
