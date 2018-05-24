通过 `app.server` 获取原始的 `http.Server` 实例，无需 `listen()` 监听端口：

```typescript
import { Connect } from "@leizm/web";
import * as request from "supertest";

describe("单元测试", function () {
  it("使用app.server", async function () {
    const app = new Connect();
    await request(app.server).get("/").expect(200);
  });
});
```
