## 使用 connect 中间件

```typescript
import { Connect, fromClassicalHandle } from "@leizm/web";
import * as bodyParser from "body-parser"

const app = new Connect();
app.use("/", fromClassicalHandle(bodyParser.json()));
app.use("/", fromClassicalHandle(function (req, res, next) {
  // 自定义 connect 中间件
  // ...
  next();
}));
```

