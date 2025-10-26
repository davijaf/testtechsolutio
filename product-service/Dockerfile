FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /workspace/app

# Copy parent POM first
COPY pom.xml ./pom.xml

# Copy module POM and source
COPY product-service/pom.xml ./product-service/pom.xml
COPY product-service/src ./product-service/src

RUN apk add --no-cache maven
RUN mvn -f product-service/pom.xml clean package -DskipTests

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

COPY --from=build /workspace/app/product-service/target/*.jar app.jar

EXPOSE 8081

ENTRYPOINT ["java", "-jar", "app.jar"]

