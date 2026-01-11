@echo off
echo Starting Backend...
set JAVA_HOME=C:\Program Files\Java\jdk-17
set PATH=%JAVA_HOME%\bin;%PATH%
cd /d "c:\Users\Hp\Desktop\Naija_market\NigeriaMarketplace\backend"
call mvnw spring-boot:run -Dspring-boot.run.jvmArguments="-Dserver.port=8080 -Dspring.h2.console.enabled=true -Dspring.h2.console.path=/h2-console -Dspring.datasource.url=jdbc:h2:mem:nigeriamarketplace -Dspring.datasource.driverClassName=org.h2.Driver -Dspring.datasource.username=sa -Dspring.datasource.password=password"
