pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    environment {
        IMAGE_NAME = 'superx'
        CONTAINER_NAME = 'superx-jenkins'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Code downloaded from GitHub.'
            }
        }

        stage('Node.js Check') {
            steps {
                sh '''
                    node --version
                    npm --version
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '''
                    if [ -f package.json ]; then
                        npm install
                    else
                        echo "No package.json found."
                    fi
                '''
            }
        }

        stage('Build') {
            steps {
                sh '''
                    if [ -f package.json ]; then
                        npm run build --if-present
                    else
                        echo "Static website. Build not required."
                    fi
                '''
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t superx:latest .'
            }
        }

        stage('Docker Deploy') {
            steps {
                sh '''
                    docker rm -f superx-jenkins || true

                    docker run -d \
                        --name superx-jenkins \
                        -p 8083:80 \
                        superx:latest
                '''
            }
        }

        stage('Verify') {
            steps {
                sh 'docker ps'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check Console Output.'
        }
    }
}
