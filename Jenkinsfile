// Alternative to GitHub Actions: same stages, run on Jenkins
pipeline {
  agent any
  environment { IMAGE = "YOUR_DOCKERHUB_USER/superx" }
  stages {
    stage('Checkout')  { steps { checkout scm } }
    stage('SonarQube') {
      steps { withSonarQubeEnv('sonarqube') { sh 'sonar-scanner' } }
    }
    stage('Snyk')      { steps { sh 'snyk test --severity-threshold=high || true' } }
    stage('Build')     { steps { sh 'docker build -t $IMAGE:$BUILD_NUMBER .' } }
    stage('Selenium')  {
      steps {
        sh '''
          docker rm -f superx-test || true
          docker run -d -p 8080:80 --name superx-test $IMAGE:$BUILD_NUMBER
          pip install -r tests/requirements.txt
          pytest -v tests/
        '''
      }
      post { always { sh 'docker rm -f superx-test || true' } }
    }
    stage('Push') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub', usernameVariable: 'U', passwordVariable: 'P')]) {
          sh 'echo $P | docker login -u $U --password-stdin && docker push $IMAGE:$BUILD_NUMBER'
        }
      }
    }
    stage('Deploy') {
      steps { sh 'kubectl set image deployment/superx superx=$IMAGE:$BUILD_NUMBER && kubectl rollout status deployment/superx' }
    }
  }
}
