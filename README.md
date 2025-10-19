## Introduction

This project illustrates how to upload large files using fetch client in NodeJS.

## Install Dependencies

```shell
npm ci
```

## Generate random file
Use GitBash of WSL in Windows.
```shell
# This will generate 100Gb random file
dd if=/dev/urandom of=./random.bin bs=1G count=100
```

## Start Server
```shell
node index.js
```

## Upload file with NodeJS client
```shell
node post-file.js
```
File will appear in the uploads folder
