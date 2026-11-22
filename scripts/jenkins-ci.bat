@echo off
setlocal enabledelayedexpansion

set IMAGE_NAME=adactin-playwright:jenkins-test
set CONTAINER_NAME=adactin-playwright-%BUILD_NUMBER%

echo [1/4] Building Docker image...
docker build -t %IMAGE_NAME% .
if errorlevel 1 exit /b 1

echo [2/4] Running Playwright tests in Docker...
docker run --name %CONTAINER_NAME% -e CI=true %IMAGE_NAME%
set TEST_EXIT_CODE=%errorlevel%

echo [3/4] Copying reports out of the container...
if exist playwright-report rmdir /s /q playwright-report
if exist allure-results rmdir /s /q allure-results
if exist test-results rmdir /s /q test-results
if exist logs rmdir /s /q logs
docker cp %CONTAINER_NAME%:/app/playwright-report ./playwright-report
docker cp %CONTAINER_NAME%:/app/allure-results ./allure-results
docker cp %CONTAINER_NAME%:/app/test-results ./test-results
docker cp %CONTAINER_NAME%:/app/logs ./logs

echo [4/4] Removing the finished container...
docker rm %CONTAINER_NAME% >nul 2>&1

exit /b %TEST_EXIT_CODE%
