# 充电桩

## 环境配置

### 安装数据库

本项目依赖Postgresql数据库，通过[此链接](https://www.enterprisedb.com/downloads/postgres-postgresql-downloads)下载

### NodeJS

本项目使用NodeJS作为运行环境，通过[此链接](https://nodejs.org/en/download)下载

### 包管理器

本项目采用`pnpm`作为包管理器，通过以下代码安装它, 在Windwows上使用时需要设置`ExecutionPolicy`, 详见[链接](https://learn.microsoft.com/zh-cn/powershell/module/microsoft.powershell.core/about/about_execution_policies?view=powershell-7.5)

```powershell
corepack enable
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned
```

## 开发

```powershell
# 以开发模式运行
pnpm -r dev
# 打包代码
pnpm -r build
# 部署NextJS
pnpm -F nextjs start
```

## 部署
