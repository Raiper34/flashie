[![npm version](https://img.shields.io/docker/pulls/raiper34/flashie)](https://hub.docker.com/r/raiper34/flashie)
[![npm version](https://img.shields.io/docker/image-size/raiper34/flashie)](https://hub.docker.com/r/raiper34/flashie)
![Docker Image Version](https://img.shields.io/docker/v/raiper34/flashie)
[![npm version](https://img.shields.io/docker/stars/raiper34/flashie)](https://hub.docker.com/r/raiper34/flashie)
[![GitHub License](https://img.shields.io/github/license/raiper34/flashie)](https://github.com/Raiper34/flashie)
[![GitHub Repo stars](https://img.shields.io/github/stars/raiper34/flashie)](https://github.com/Raiper34/flashie)

# Flashie - selfhosted Flash app manager
TODO

### Content
- [🚀 Installation](#-installation)
  - [Docker](#docker)
    - [Docker command](#docker-command)
    - [Docker compose](#docker-compose)
  - [Build from source](#build-from-source)
    - [Process](#requirements)
    - [Requirements](#process)
  - [Environment variables](#environment-variables)
- [⚖️ License](#-license)

## 🚀 Installation
Recommended and the easiest way how to start to use of Flashie is using docker.

### Docker

Just run docker command or use docker compose configuration.
For detailed configuration, see available [environment variables](#environment-variables).

#### Docker command
```shell
docker run -d -p 3000:3000 \
  -v /path/to/downloads:/app/backend/downloads \
  raiper34/flashie:latest
```

#### Docker compose
```yaml
services:
  flashie:
    image: raiper34/flashie:latest
    container_name: flashie
    restart: unless-stopped
    ports:
      - "3000:3000"
    volumes:
      - /path/to/downloads:/app/backend/downloads
```

### Build from source

Flashie can be also build from source files on your own.

#### Requirements
- Node v18.19.1 (it is recommended to use `nvm` node version manager to install proper version of node)

#### Process
- install Node v18.19.1 using `nvm install` and use that node version `nvm use`
- from project root install all dependencies using `npm install`
- copy `.env.default` as `.env` in `src/backend` folder and modify desired environment properties (see [environment variables](#environment-variables))
- build source files `npm run build`
    - built project will be stored in `dist` folder
- start server `npm run start`

### Environment variables

Some behaviour and settings of app can be configured using environment variables and `.env` file.

 Name                 | Default                                     | Description                            |
----------------------|---------------------------------------------|----------------------------------------|
 DB_PATH              | `./config/db.sqlite` (relative to backend)  | Path where app database will be stored |
 FE_PATH              | `../frontend/browser` (relative to backend) | Path to frontend part of application   |
 PORT                 | 3000                                        | Port of app server                     |

# ⚖️ License
[MIT](https://choosealicense.com/licenses/mit/)
