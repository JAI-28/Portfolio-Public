#!/bin/bash
set -e  # exit on error
set -o pipefail

# ----------------------------
# CONFIGURATION
# ----------------------------
APP_DIR=~/Deployments/Portfolio          # Path to your Next.js project
GIT_BRANCH=main                # Branch to deploy
PM2_APP_NAME=next-app          # PM2 process name

# ----------------------------
# NAVIGATE TO APP DIRECTORY
# ----------------------------
echo "Navigating to app directory..."
cd "$APP_DIR" || { echo "App directory $APP_DIR not found"; exit 1; }

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads NVM
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"

# Optional: verify node/npm
echo "Node version: $(node -v)"
echo "NPM version: $(npm -v)"

# ----------------------------
# PULL LATEST CODE
# ----------------------------
echo "Pulling latest code from $GIT_BRANCH..."
git fetch origin
git reset --hard origin/$GIT_BRANCH

# ----------------------------
# INSTALL DEPENDENCIES
# ----------------------------
echo "Installing npm packages..."
which npm
which node
which pm2
/home/ubuntu/.nvm/versions/node/v24.11.0/bin/npm install

# ----------------------------
# BUILD NEXT.JS
# ----------------------------
echo "Building Next.js app..."
/home/ubuntu/.nvm/versions/node/v24.11.0/bin/npm run build

# ----------------------------
# RESTART PM2 PROCESS
# ----------------------------
echo "Restarting PM2 process: $PM2_APP_NAME..."
if /home/ubuntu/.nvm/versions/node/v24.11.0/bin/pm2 list | grep -q "$PM2_APP_NAME"; then
    /home/ubuntu/.nvm/versions/node/v24.11.0/bin/pm2 restart "$PM2_APP_NAME"
else
    /home/ubuntu/.nvm/versions/node/v24.11.0/bin/pm2 start /home/ubuntu/.nvm/versions/node/v24.11.0/bin/npm --name "$PM2_APP_NAME" -- start
fi

# ----------------------------
# SAVE PM2 PROCESS LIST
# ----------------------------
/home/ubuntu/.nvm/versions/node/v24.11.0/bin/pm2 save

echo "Deployment completed successfully!"
