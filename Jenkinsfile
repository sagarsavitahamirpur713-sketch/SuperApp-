pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo 'Project checkout successful!'
                echo 'Build completed successfully!'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deployment stage completed!'
            }
        }
    }
}
