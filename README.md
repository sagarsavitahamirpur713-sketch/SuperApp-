# SuperX — DevOps Pipeline

SuperX is a static front-end (index.html + style.css + app.js). Nginx serves it, Docker packages it, Kubernetes (k3s) runs it.

## Tool map (what is used where, and why)
| Tool | Role in this project |
|---|---|
| Git + GitHub | Source control, pull requests |
| GitHub Actions (primary) / Jenkins (alt `Jenkinsfile`) | Pipeline automation |
| SonarQube | Code-quality scan of `site/` (JS/HTML) |
| Snyk | Dependency, container and code vulnerability scan |
| Selenium (Python + pytest) | Browser tests: title, wallet balance, all 8 sidebar views |
| Docker | Nginx image with the site |
| Docker Hub (registry) | Stores tagged images (commit SHA) |
| Terraform | Creates EC2 + security group on AWS |
| Ansible | Installs Docker, k3s, node-exporter on the server |
| Kubernetes | 2 replicas, probes, NodePort 30080 |
| Prometheus + Grafana | Metrics, uptime probe, alerts |
| Nagios / Dynatrace | Optional: use one as a second opinion (see notes) |
| Maven | Not used: SuperX is not a Java app (see notes) |

## Pipeline
Push to main -> SonarQube + Snyk -> Docker build -> Selenium on the container -> push image -> deploy to k3s -> Prometheus monitors.

## Run it
1. Put `style.css` and `app.js` into `site/`.
2. Local check: `docker build -t superx . && docker run -p 8080:80 superx` then `pip install -r tests/requirements.txt && pytest tests/`
3. Infra: `cd terraform && terraform init && terraform apply -var key_name=KEY -var my_ip=X.X.X.X/32`
4. Configure: copy `ansible/inventory.ini.example` to `inventory.ini`, set the IP, run `ansible-playbook -i inventory.ini playbook.yml`
5. GitHub secrets: DOCKERHUB_USERNAME, DOCKERHUB_TOKEN, SONAR_TOKEN, SONAR_HOST_URL, SNYK_TOKEN, EC2_HOST, EC2_SSH_KEY
6. Replace `YOUR_DOCKERHUB_USER` in `k8s/deployment.yaml` and `Jenkinsfile`.
7. Monitoring: set SERVER_PUBLIC_IP in `monitoring/prometheus.yml`, then `docker compose up -d` in `monitoring/`. Grafana at :3000.

## Notes
- Maven: add it only if you write the Selenium tests in Java or add a Java backend. Forcing it here would be fake.
- Nagios and Dynatrace: Prometheus covers monitoring here. Dynatrace is paid (free trial) and gives AI root-cause analysis; Nagios is a classic alternative. Mention them in your report as optional layers.
- AI layer: Snyk (vulnerability AI), SonarQube (code smell detection), Dynatrace Davis AI (anomaly detection).
- Do not commit the .pem key or tfstate.
