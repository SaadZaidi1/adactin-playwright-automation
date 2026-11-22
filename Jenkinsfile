pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        timeout(time: 30, unit: 'MINUTES')
    }

    triggers {
        pollSCM('H/5 * * * *')
        cron('H 2 * * 1-5')
    }

    environment {
        IMAGE_NAME = 'adactin-playwright:jenkins'
        CONTAINER_NAME = "adactin-playwright-${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t %IMAGE_NAME% .'
            }
        }

        stage('Run UI and API Tests') {
            steps {
                script {
                    def exitCode = bat(
                        returnStatus: true,
                        script: 'docker run --name %CONTAINER_NAME% -e CI=true %IMAGE_NAME%'
                    )

                    bat(returnStatus: true, script: 'docker cp %CONTAINER_NAME%:/app/playwright-report ./playwright-report')
                    bat(returnStatus: true, script: 'docker cp %CONTAINER_NAME%:/app/allure-results ./allure-results')
                    bat(returnStatus: true, script: 'docker cp %CONTAINER_NAME%:/app/test-results ./test-results')
                    bat(returnStatus: true, script: 'docker cp %CONTAINER_NAME%:/app/logs ./logs')

                    if (exitCode != 0) {
                        error("Playwright tests failed with exit code ${exitCode}")
                    }
                }
            }
        }
    }

    post {
        always {
            bat(returnStatus: true, script: 'docker rm -f %CONTAINER_NAME%')

            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])

            allure([
                includeProperties: false,
                jdk: '',
                results: [[path: 'allure-results']]
            ])

            archiveArtifacts(
                artifacts: 'playwright-report/**, allure-results/**, test-results/**, logs/**',
                allowEmptyArchive: true,
                fingerprint: true
            )
        }
    }
}
