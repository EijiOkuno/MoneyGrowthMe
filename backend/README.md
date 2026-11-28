# MyFinance Backend

Spring Boot REST API（Java 25）。

## 起動

```bash
./gradlew bootRun
```

- Bind: `127.0.0.1:8080`
- DB: `~/.myfinance/myfinance.db`
- Migrations: `src/main/resources/db/migration/`

## 確認

```bash
curl http://127.0.0.1:8080/api/health
curl http://127.0.0.1:8080/api/categories
curl http://127.0.0.1:8080/api/accounts
curl http://127.0.0.1:8080/api/transactions
```

## パッケージ構成

```text
com.myfinance
├── controller/
├── service/
├── repository/
├── entity/
├── dto/
├── config/
└── BackendApplication.java
```
