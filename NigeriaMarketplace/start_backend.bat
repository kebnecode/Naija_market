@echo off
echo Checking if Java is installed...

java -version
if %errorlevel% neq 0 (
    echo Java is not installed or not in PATH.
    echo Please install Java JDK 17 or higher and set JAVA_HOME environment variable.
    echo Download Java from: https://www.oracle.com/java/technologies/downloads/
    pause
    exit /b 1
)

echo Java is installed. Starting backend server...

cd /d "c:\Users\Hp\Desktop\Naija_market\NigeriaMarketplace\backend"

echo Checking if Maven is available...
mvn -version
if %errorlevel% neq 0 (
    echo Maven is not available. Using Maven Wrapper...
    if exist mvnw.cmd (
        echo Starting backend with Maven Wrapper...
        call mvnw.cmd spring-boot:run
    ) else (
        echo Neither Maven nor Maven Wrapper found.
        echo Please install Maven or ensure mvnw.cmd exists in the backend directory.
        pause
        exit /b 1
    )
) else (
    echo Starting backend with Maven...
    call mvn spring-boot:run
)

pause