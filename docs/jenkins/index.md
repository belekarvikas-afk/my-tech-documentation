
# Jenkins Documentation

Learn CI/CD and build automation.

## Topics

- Jenkins architecture
- Installation
- Jenkins jobs
- Pipeline as Code
- Jenkinsfile
- Agents and nodes
- Plugins

## What is Jenkins?

Jenkins is an open-source automation server used to build, test and deploy applications.

## Example Jenkinsfile

```groovy
pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Building application'
            }
        }

        stage('Test') {
            steps {
                echo 'Running tests'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application'
            }
        }
    }
}
```
