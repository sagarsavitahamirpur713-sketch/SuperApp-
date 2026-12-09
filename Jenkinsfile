pipeline {
    agent any

    environment {
        IMAGE_NAME = 'superx'
        CONTAINER_NAME = 'superx-jenkins'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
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
                        echo "No package.json found. Skipping npm install."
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
                        echo "Static website. No npm build required."
                    fi
                '''
            }
        }

        stage('Docker Build') {
            steps {
                sh '''
                    docker build -t $IMAGE_NAME:latest .
                '''
            }
        }

        stage('Docker Deploy') {
            steps {
                sh '''
                    docker rm -f $CONTAINER_NAME || true

                    docker run -d \
                        --name $CONTAINER_NAME \
                        -p 8083:80 \
                        $IMAGE_NAME:latest
                '''
            }
        }

        stage('Verify') {
            steps {
                sh '''
                    docker ps
                    echo "SuperX deployment completed."
                '''
            }
        }
    }

    post {
        success {
            echo 'SuperX pipeline completed successfully!'
        }

        failure {
            echo 'SuperX pipeline failed!'
        }
    }
}
