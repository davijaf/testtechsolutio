FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /workspace/app

# Copy parent POM first
COPY pom.xml ./pom.xml

# Copy module POM and source
COPY stock-query-service/pom.xml ./stock-query-service/pom.xml
COPY stock-query-service/src ./stock-query-service/src

RUN apk add --no-cache maven
RUN mvn -f stock-query-service/pom.xml clean package -DskipTests

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

COPY --from=build /workspace/app/stock-query-service/target/*.jar app.jar

EXPOSE 8082

ENTRYPOINT ["java", "-jar", "app.jar"]

