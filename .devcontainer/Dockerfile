FROM debian

RUN apt-get update && export DEBIAN_FRONTEND=noninteractive \
  && apt-get -y install --no-install-recommends \
  git \
  curl \
  wget \
  vim \
  openssh-client \
  build-essential \
  ca-certificates \
  sudo \
  && apt-get clean -y && rm -rf /var/lib/apt/lists/*

ENV NODE_VERSION=25.0.0
RUN curl -fsSL https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-x64.tar.xz -o node.tar.xz \
  && tar -xJf node.tar.xz -C /usr/local --strip-components=1 \
  && rm node.tar.xz \
  && node --version \
  && npm --version

RUN npm install -g pnpm

ENV GO_VERSION=1.25.3
RUN curl -OL https://golang.org/dl/go${GO_VERSION}.linux-amd64.tar.gz \
  && tar -C /usr/local -xzf go${GO_VERSION}.linux-amd64.tar.gz \
  && rm go${GO_VERSION}.linux-amd64.tar.gz

ENV PATH=$PATH:/usr/local/go/bin
ENV GOPATH=/go
ENV PATH=$PATH:$GOPATH/bin

RUN go install github.com/air-verse/air@latest

RUN mkdir -p /workspace
ARG USERNAME=editor
ARG USER_UID=1000
ARG USER_GID=$USER_UID

RUN groupadd --gid $USER_GID $USERNAME \
  && useradd --uid $USER_UID --gid $USER_GID -m -s /bin/bash $USERNAME \
  && mkdir -p /go && chown -R $USER_UID:$USER_GID /go \
  && echo "$USERNAME ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers

USER $USERNAME

RUN cat >> /home/$USERNAME/.bashrc <<'EOF'
commit() {
  if [ $# -eq 0 ]; then
    echo "Error: Please provide a commit message"
    return 1
  fi
  git add --all
  git commit -m "$*"
  git pull
  git push
}
EOF

WORKDIR /workspace
