在线笔记
优点：
可部署于手机、电脑，文本信息在本地json中，数据安全。
在线笔记提供免费、安全的在线记事本，跨设备数据同步，用于直接在浏览器中创建、删除纯文本，无需注册。支持以TXT格式导出。
缺点：
没有提供密码保护，不要存放敏感信息。
 

static 文件夹内为打包后的前端静态资源。
certs 文件夹内为自签名证书和私钥。
https-json-server.js 为https服务
index.js 为http服务
#### 开发
在项目目录中运行以下命令以安装依赖包：
```
nvm use 18.16.0
npm install
```
 
启动https服务，执行`npm run https` ，启动后访问 http://localhost:3002 或者 http://ip:3002 （可以使用 openssl生成自签名证书和私钥。）

普通用户： `npm run start`，启动后访问 https://localhost:3002 或者 https://ip:3002

![图-demo](./demo.png)

#### NCC
`npm install @vercel/ncc --save-dev`
NCC 是 Vercel 出品的 “零配置神器”，尤其适合打包 CLI 工具或服务器脚本，连依赖带代码整合成一个文件，部署时再也不用传整个 node_modules。
执行 `npm run ncchttps` 或 `npm run ncchttp`可重新使用ncc打包。
启动：进入 distHttp或distHttps 目录，执行`node index.js`，即可启动！ 

#### Nexe
Nexe是一个开源项目，旨在将Node.js应用程序编译成单个可执行文件。这意味着你可以将你的Node.js应用打包成一个独立的可执行文件，无需用户安装Node.js环境即可运行。
https://www.npmjs.com/package/nexe

进入 distHttp或distHttps 目录，执行相关命令即可打包。

#### 技术栈
json-server 是一款小巧的接口模拟工具，一分钟内就能搭建一套 Restful 风格的 API，尤其适合前端接口测试使用。只需指定一个 json 文件作为 api 的数据源即可，使用起来非常方便。

主页地址：https://www.npmjs.com/package/json-server   
Github项目地址：https://github.com/typicode/json-server

  