# Docker commands

- docker build -t debabrata100/first-ms:posts .
- docker build -t debabrata100/first-ms:event-bus .

# Kubernetes commands

- kubectl apply -f posts.yaml
- kubectl exec -it posts -- sh
- kubectl rollout restart deployment posts-depl

# ingress-nginx

https://kubernetes.github.io/ingress-nginx/deploy/#quick-start

kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.14.0/deploy/static/provider/cloud/deploy.yaml
