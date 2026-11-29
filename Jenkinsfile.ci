pipeline{
    agent any
    tools { nodejs 'node20'}

    stages{
        stage('checkout'){
            steps { checkout scm }
        }
        stage('install & test backend'){
            steps {
                dir('backend'){
                    bat 'npm ci'
                    bat 'npm test'
                }
            }
        }
        stage('Install & Build frontend') {
            steps {
                dir('frontend'){
                    bat 'npm ci'
                    bat 'npm run build'
                }
            }
        }
    }

    post{
            success { echo 'CI PASSED'}
            failure { echo 'CI FAILED'}
        }
}