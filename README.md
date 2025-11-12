# Description

There are 5 micro services: comments, event-bus, moderation, posts and query.Each micro services has its own storage objects. Each has Dockerfile. They have been build and paushed to account: debabrata100.
All will be deployed to kubernetes cluster.
In Infra section we have deployment.yaml for each micro service. and in each depoyment file we added pod configuration and ClusterIp services configuration. We have added one NodePort service for posts microservice for local devlopment. We have added ingress controller that will manage out routing configuration for 5 microservice pods.

# Docker commands

- Build docker images

* docker build -t debabrata100/posts .
* docker build -t debabrata100/comments .
* docker build -t debabrata100/moderation .
* docker build -t debabrata100/event-bus .
* docker build -t debabrata100/query .

- To Push to docker

* docker push debabrata100/query

# Kubernetes commands

- kubectl apply -f posts.yaml
- kubectl exec -it posts -- sh
- kubectl rollout restart deployment posts-depl

# Install ingress-nginx

https://kubernetes.github.io/ingress-nginx/deploy/#quick-start

kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.14.0/deploy/static/provider/cloud/deploy.yaml

# Ingress configuration

open /etc/hosts `code /etc/hosts`
and add this line
`127.0.0.1 posts.com`
This will redirect all tracfic from localhosts to posts.com
Also make sure no service is running on port 80
We have ingress-srv.yaml file that contains routing configuration for pods

## Request Urls

create post: POST-`http://posts.com/posts/create`
create comment: POST-`http://posts.com/<post-id>/comments`
get all posts: GET-`http://posts.com/posts`

# Automate docker build and kubernetes deployment

we have skaffold.yaml to automate all the tasks
`$ skaffold dev`

To install skaffold visit: [https://skaffold.dev/](https://skaffold.dev/)
