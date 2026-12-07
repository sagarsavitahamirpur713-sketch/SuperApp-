pipeline {
    agent any

    environment {
        IMAGE = "YOUR_DOCKERHUB_USER/superx"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Snyk Security Scan') {
            steps {
                sh 'snyk test --severity-threshold=high || true'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t $IMAGE:$BUILD_NUMBER .'
            }
        }

        stage('Selenium Testing') {
            steps {
                sh '''
                    docker rm -f superx-test || true

                    docker run -d \
                        -p 8082:80 \
                        --name superx-test \
                        $IMAGE:$BUILD_NUMBER

                    pip install -r tests/requirements.txt

                    pytest -v tests/
                '''
            }

            post {
                always {
                    sh 'docker rm -f superx-test || true'
                }
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub',
                        usernameVariable: 'U',
                        passwordVariable: 'P'
                    )
                ]) {
                    sh '''
                        echo $P | docker login -u $U --password-stdin
                        docker push $IMAGE:$BUILD_NUMBER
                    '''
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                    kubectl set image deployment/superx \
                    superx=$IMAGE:$BUILD_NUMBER

                    kubectl rollout status deployment/superx
                '''
            }
        }
    }
}
