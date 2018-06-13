## 使用 connect 中间件

```typescript
import { Connect, fromClassicalHandle } from "@leizm/web";
import * as bodyParser from "body-parser"

const app = new Connect();
// 通过 fromClassicalHandle 函数转换 connect 中间件
app.use("/", fromClassicalHandle(bodyParser.json()));
app.use("/", fromClassicalHandle(function (req, res, next) {
  // 自定义 connect 中间件
  // ...
  next();
}));
```

## 在 connect 中使用

```typescript
import { Connect, toClassicalHandle } from "@leizm/web";
import * as connect from "connect";

const app = new Connect();

// 通过 app.handleRequest 方法处理请求
const app2 = connect();
app2.use(app.handleRequest);

// 转化 @leizm/web 格式中间件
app2.use(toClassicalHandle(function (ctx) {
  console.log('中间件已经执行');
  ctx.next();
}));
```
