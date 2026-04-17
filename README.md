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

```bash
docker-compose up -d --build
```

```bash
# 进入数据库
docker compose exec database psql -U admin -d mydatabase
```

### NOTE

在PostgreSQL 15版本之前，公共模式（PUBLIC schema）的默认权限较为宽松，任何用户都可以在公共模式中创建表。然而，这一行为在PostgreSQL 15中得到了限制，现在只有数据库所有者才能在公共模式中创建对象。

解决方案

在数据库CLI中执行以下语句

```sql
GRANT ALL ON SCHEMA public TO [YOUR_USER_NAME];
```

或者自行建库，不使用默认库

```sql
CREATE DATABASE [YOUR_NEW_DATABASE]
```

若需要将数据库指定给其它用户

```sql
CREATE DATABASE my_new_db OWNER another_user;
```
